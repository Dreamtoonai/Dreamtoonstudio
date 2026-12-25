# Private check only: puts out/faces.jpg beside the reference pictures (never used in the video)
import sys
from PIL import Image
r=Image.open(sys.argv[1]).convert('RGB');f=Image.open('out/faces.jpg');o=Image.new('RGB',(1700,1300))
o.paste(r.crop((522,16,880,376)).resize((500,503)),(0,60));o.paste(r.crop((1590,0,1910,382)).resize((500,597)),(0,660))
o.paste(f.resize((1200,2133)).crop((0,0,1200,1066)).resize((720,640)),(500,0));o.paste(f.resize((1200,2133)).crop((0,1066,1200,2133)).resize((720,640)),(500,650))
o.paste(f.resize((270,480)),(1230,0));o.save('out/facecmp.png')
