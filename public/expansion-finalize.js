for (const l of LAWS.slice(60)) { const start=STARTS[l.group], size=STARTS[l.group+1]-start, j=l.id-start; l.related=[start+(j+1)%size,start+(j+size-1)%size,start+(j+5)%size]; }
