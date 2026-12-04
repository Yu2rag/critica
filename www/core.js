const QUICK_N=10, EXAM_N=20; // quiz sizes; labels and slicing both read these
var SVG={};
const CHAPTERS=[];
const TERMS=[];
const termIdx=(ch,list)=>list.map(k=>TERMS.find(t=>t.ch===ch&&t.en.toLowerCase().startsWith(k.toLowerCase()))).filter(Boolean);
