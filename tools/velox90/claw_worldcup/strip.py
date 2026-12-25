# python3 strip.py 0.1 1.2 ...  -> out/strip.jpg, the named seconds side by side
import sys
from PIL import Image
t=[round(float(x)*60) for x in sys.argv[1:]];n=min(8,len(t));w=290;h=516;s=Image.new('RGB',(n*w,-(-len(t)//n)*h))
for i,f in enumerate(t): s.paste(Image.open(f'out/frames/{f:04d}.jpg').resize((w-3,h-3),1),(i%n*w,i//n*h))
s.save('out/strip.jpg')
