-- Steam Atmosphere .star loader. Format-compatible implementation for Millennium Starlight v2.
-- Millennium's original shim is MIT-licensed; format/spec adapted from
-- SteamClientHomebrew/Millennium/starlight/src/shim.lua (2026).
local bit = require('bit')
local bxor, band = bit.bxor, bit.band
local HEADER_SIZE, ENTRY_SIZE = 12, 256
local function u16(s,p)
  local a,b = s:byte(p,p+1)
  return a+b*256
end
local function u32(s,p)
  local a,b,c,d = s:byte(p,p+3)
  return a+b*256+c*65536+d*16777216
end
local function u64(s,p)
  return u32(s,p)+u32(s,p+4)*4294967296
end
local function decode(raw,flags)
  local data = raw
  if band(flags,0x40) ~= 0 then
    local chars = {}
    for i=1,#data do chars[i] = string.char(band(bxor(data:byte(i),0x4D,(i-1)%256),0xFF)) end
    data = table.concat(chars)
  end
  -- Parity framing uses 64 bytes payload + 12 bytes checksum per block.
  if flags ~= 0 then
    local parts, pos = {},1
    while pos <= #data do
      assert(#data-pos+1 >= 12, 'bad parity frame')
      local ending = math.min(pos+63,#data-12)
      local chunk = data:sub(pos,ending)
      parts[#parts+1] = chunk
      pos = ending+13
    end
    data = table.concat(parts)
  end
  if band(flags,0x80) ~= 0 then
    assert(type(MILLENNIUM_DECOMPRESS)=='function','missing Millennium decompress API')
    data = MILLENNIUM_DECOMPRESS(data)
  end
  return data
end
local function subentries(s)
  if type(s)~='string' or #s<4 then return {} end
  local count,pos,files = u32(s,1),5,{}
  for _=1,count do
    local nl,dl=u16(s,pos),u32(s,pos+2)
    pos=pos+6
    files[#files+1]={ name=s:sub(pos,pos+nl-1),data=s:sub(pos+nl,pos+nl+dl-1) }
    pos=pos+nl+dl
  end
  return files
end
return function(path)
  local f=assert(io.open(path,'rb'),'cannot open STAR file: '..path)
  local n=u32(assert(f:read(4)),1)
  f:seek('set',4+n)
  local hdr=assert(f:read(HEADER_SIZE))
  assert(hdr:sub(1,4)=='STAR','invalid STAR magic')
  local count=hdr:byte(7)
  local tablebytes=assert(f:read(count*ENTRY_SIZE))
  local sections,maximum={},0
  for i=0,count-1 do
    local base=i*ENTRY_SIZE+1
    local e={
      id=tablebytes:byte(base),
      encode_flags=tablebytes:byte(base+1),
      meta_flags=u32(tablebytes,base+4),
      offset=u64(tablebytes,base+8),
      length=u64(tablebytes,base+16),
      crc32=u32(tablebytes,base+24)
    }
    sections[#sections+1]=e
    if band(e.meta_flags,1)==0 then maximum=math.max(maximum,e.offset+e.length) end
  end
  f:seek('set',0)
  local bytes=assert(f:read(4+n+maximum))
  f:close()
  local start=4+n+1
  local function get(id)
    for _,e in ipairs(sections) do
      if e.id==id then
        local a=start+e.offset
        local b=a+e.length-1
        if b>#bytes then return nil end
        return decode(bytes:sub(a,b),e.encode_flags)
      end
    end
  end
  return {
    version={major=hdr:byte(5),minor=hdr:byte(6)},
    sections=sections,
    metadata_raw=function() return get(1) end,
    backend=function() return subentries(get(2)) end,
    frontend=function() return subentries(get(3)) end,
    webkit=function() return subentries(get(4)) end
  }
end
