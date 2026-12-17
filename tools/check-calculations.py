"""Independently recompute worked values without machine-learning packages."""
import json
import math
from pathlib import Path

root=Path(__file__).resolve().parents[1]
def data(ch, part):
    file=root/"content"/f"ch{ch:02}"/(part+".js")
    return {p["id"]:p for p in json.loads(file.read_text("utf-8").split(" = ",1)[1].strip()[:-1])}

def close(a,b,tol=1e-8):
    assert math.isclose(a,b,rel_tol=tol,abs_tol=tol),(a,b)

def network(a,b):
    x=[1,2]
    hidden=[max(0,sum(w*v for w,v in zip(row,x))) for row in a]
    output=max(0,sum(w*v for w,v in zip(b,hidden)))
    return output,(output-5)**2/2

w1=[[1,0],[0,1]]
w2=[1,1]
assert network(w1,w2)==(3,2)
step=1e-5
for weights in [*w1,w2]:
    for j,expected in enumerate([-2,-4]):
        v=weights[j]
        weights[j]=v+step
        upper=network(w1,w2)[1]
        weights[j]=v-step
        lower=network(w1,w2)[1]
        weights[j]=v
        close((upper-lower)/(2*step),expected)
for q in [data(3,"quiz")[k] for k in ("4.19","4.20")]+[data(3,"practice")[k] for k in ("4.24","4.25")]:
    assert r"\begin{bmatrix}1&0\\0&1\end{bmatrix}" in q["prompt"]
    assert r"\begin{bmatrix}1&1\end{bmatrix}" in q["prompt"]
assert data(3,"quiz")["4.19"]["key"]=="C" and data(3,"quiz")["4.20"]["key"]=="D"
def entropy(p):
    return -sum(v*math.log2(v) for v in (p,1-p) if v)
close(entropy(.7),.881290899)
close(entropy(9/14)*math.log(2),.65175656,1e-7)
close(entropy(9/14)-10/14*entropy(2/5),.2467498198)
assert data(4,"quiz")["5.2"]["accept"]=="BC"
x=5
for fx in [4.24,2.1664,1.419904,1.15116544]:
    x-=.2*(2*x-4)
    close(x*x-4*x+5,fx)
pts=[(2,5),(3,2),(5,1),(6,4),(7,3),(4,4)]
centers=[pts[0],pts[4]]
dist=lambda a,b:sum((i-j)**2 for i,j in zip(a,b))
for _ in range(2):
    labels=[min(range(2),key=lambda k:dist(p,centers[k])) for p in pts]
    assert labels==[0,0,1,1,1,0]
    centers=[tuple(sum(p[j] for p,k0 in zip(pts,labels) if k0==k)/labels.count(k)
                   for j in range(2)) for k in range(2)]
close(sum(dist(p,centers[k]) for p,k in zip(pts,labels)),40/3)
for p,side in [((1,1),1),((2,2),1),((2,0),-1)]:
    close(-p[0]+p[1]+1,side)
close(.5*math.log(.9/.1),1.098612289)
src=[(-2,-2),(-1,-1),(1,1),(2,2)]
for angle,variance in [(0,2.5),(45,5),(-45,0)]:
    rad=math.radians(angle)
    close(sum((a*math.cos(rad)+b*math.sin(rad))**2 for a,b in src)/4,variance)
cm=((8,1,1),(2,3,0),(1,1,3))
tp=[cm[k][k] for k in range(3)]
rows=list(map(sum,cm))
cols=list(map(sum,zip(*cm)))
close(sum(2*t/(r+c) for t,r,c in zip(tp,rows,cols))/3,.676190476)
close(sum(tp)/sum(rows),.7)
print("PASS finite-difference ANN gradients, ID3 entropy/gain, GD trajectory, SVM margins, K-means WCSS, AdaBoost, PCA and macro/micro-F1")
