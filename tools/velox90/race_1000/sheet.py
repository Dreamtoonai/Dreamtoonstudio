# Contact sheet of out/frames -> out/sheet.jpg
import glob,sys
from PIL import Image
n=int(sys.argv[1]) if len(sys.argv)>1 else 10;w=int(sys.argv[2]) if len(sys.argv)>2 else 250
F=sorted(glob.glob('out/frames/*.jpg'));h=w*16//9;s=Image.new('RGB',(n*w,-(-len(F)//n)*h))
for i,f in enumerate(F): s.paste(Image.open(f).resize((w-3,h-3),1),(i%n*w,i//n*h))
s.save('out/sheet.jpg')
