"""Build and verify an unsigned Starlight v2 package.
Run: python build.py (requires msgpack and lz4).
"""
from pathlib import Path
import struct, zlib, functools, hashlib, json
ROOT = Path(__file__).resolve().parent
import msgpack
import lz4.block

def fnv(data, h=0x811c9dc5):
    for x in data:
        h = ((h ^ x) * 0x01000193) & 0xffffffff
    return h

def decode(blob, flags):
    data = bytes(c ^ 77 ^ (i % 256) for i, c in enumerate(blob)) if flags & 64 else blob
    if flags:
        chunks, rolling = [], 0xa7c3e91f
        for index, pos in enumerate(range(0, len(data), 76)):
            end = min(pos + 64, len(data) - 12)
            chunk = data[pos:end]
            x = functools.reduce(lambda a, b: a ^ b, chunk, 0)
            rolling = fnv(struct.pack('<I', x), rolling)
            assert struct.unpack_from('<III', data, end) == (x, rolling, index)
            chunks.append(chunk)
        data = b''.join(chunks)
    return lz4.block.decompress(data) if flags & 128 else data

def encode(data):
    data = lz4.block.compress(data, store_size=True)
    chunks, rolling = [], 0xa7c3e91f
    for index, pos in enumerate(range(0, len(data), 64)):
        chunk = data[pos:pos + 64]
        x = functools.reduce(lambda a, b: a ^ b, chunk, 0)
        rolling = fnv(struct.pack('<I', x), rolling)
        chunks.append(chunk + struct.pack('<III', x, rolling, index))
    return bytes(c ^ 77 ^ (i % 256) for i, c in enumerate(b''.join(chunks)))

def parse(b):
    start = 4 + struct.unpack_from('<I', b)[0]
    assert b[start:start+4] == b'STAR'
    assert b[start+4:start+6] == bytes([2, 0])
    assert b[start+7] == 0, 'Signed packages require the official signing workflow'
    assert fnv(b[4:start]) == struct.unpack_from('<I', b, start+8)[0]
    sections = []
    end_previous = 12 + b[start+6] * 256
    for i in range(b[start+6]):
        e = b[start+12+i*256:start+12+(i+1)*256]
        off, size, crc = struct.unpack_from('<QQI', e, 8)
        assert off >= end_previous and start+off+size <= len(b)
        raw = b[start+off:start+off+size]
        assert zlib.crc32(raw) == crc
        sections.append((e, decode(raw, e[1])))
        end_previous = off + size
    assert start + end_previous == len(b)
    return start, sections

meta = json.loads((ROOT / 'metadata.json').read_text(encoding='utf-8'))
loader = (ROOT / 'loader.lua').read_bytes()
header = struct.pack('<I', len(loader)) + loader + b'STAR' + bytes([2, 0, 3, 0]) + struct.pack('<I', fnv(loader))
js = (ROOT / 'bundle.js').read_bytes()
engine = js[js.index(b'const STORAGE_KEY'):js.index(b'// Steam Atmosphere |')]
webkit = b'(() => {\n' + engine + (ROOT / 'webkit.js').read_bytes() + b'\n})();\n'
worker = engine + b'\n' + (ROOT / 'render-worker.js').read_bytes()
worker_marker = b'const SNOW_WORKER_SOURCE = null;'
assert js.count(worker_marker) == 1
js = js.replace(worker_marker, b'const SNOW_WORKER_SOURCE = ' + json.dumps(worker.decode()).encode() + b';')

def bundle_payload(source):
    name = b'bundle.js'
    return struct.pack('<IHI', 1, len(name), len(source)) + name + source

payloads = [msgpack.packb(meta, use_bin_type=True), bundle_payload(js), bundle_payload(webkit)]
entries = [bytes([kind]) + bytes(255) for kind in (1, 3, 4)]
table, blobs = [], []
offset = 12 + 256 * len(entries)
for entry, payload in zip(entries, payloads):
    blob = encode(payload)
    e = bytearray(entry); e[1] = 0xc0
    struct.pack_into('<QQI', e, 8, offset, len(blob), zlib.crc32(blob))
    table.append(e); blobs.append(blob); offset += len(blob)
result = header + b''.join(table) + b''.join(blobs)
_, verified = parse(result)
assert [e[0] for e, _ in verified] == [1, 3, 4]
assert [p for _, p in verified] == payloads
out = ROOT / f"{meta['id']}-{meta['version']}.star"
out.write_bytes(result)
print('Built and verified:', out)
print('SHA256:', hashlib.sha256(result).hexdigest())
