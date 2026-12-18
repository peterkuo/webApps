// Directory mark with one circular amber tile.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length),input,number(crc32(input))]);
}
mkdirSync('icons',{recursive:true});
for (const n of [180,192,512]) {
  const data = Buffer.alloc((n*3+1)*n);
  for (let y=0;y<n;y++) for (let x=0;x<n;x++) {
    const dx = Math.abs(x+.5-n/2), dy = Math.abs(y+.5-n/2);
    const amber = x>=n/2 && y<n/2;
    const r = amber ? .14 : .04;
    const distance = d => Math.max(0,Math.abs(d/n-.18)-(.14-r));
    const ink = Math.hypot(distance(dx),distance(dy)) <= r;
    data.writeUIntBE(ink ? (amber?0xffb25d:0xf3f6f3) : 0x135646, y*(n*3+1)+1+x*3, 3);
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a','hex'),
    chunk('IHDR',Buffer.concat([number(n),number(n),Buffer.from([8,2,0,0,0])])),
    chunk('IDAT',deflateSync(data)),chunk('IEND',Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-'+n+'.png',png);
}
