function nums(s,n){const a=s.trim().split(/[,\n]/);if((n&&a.length!==n)||a.some(x=>!x.trim()||!Number.isFinite(+x)||+x<0))throw Error('Check the number of values and use nonnegative numbers');return a.map(Number)}

function round(x){if(!Number.isFinite(x))throw Error('Numbers outside supported range');return +x.toFixed(8)}

function run(s){
 const [cash,a,b,f,l]=nums(s,5);if(Math.min(cash,a,b)<=0||Math.max(f,l)>=100)throw Error('Use positive amounts and rates below 100')
 const units=cash*(1-f/100)/(a*(1+l/100)),end=units*b*(1-l/100)*(1-f/100)
 return [['Units',round(units)],['Final USD',round(end)],['Net USD',round(end-cash)],['Return %',round(100*(end/cash-1))]]
}
if(typeof module!=="undefined")module.exports=run;
