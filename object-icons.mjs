const shapes={
 mirror:'<rect x="23" y="7" width="50" height="61" rx="19"/><path d="M31 58h34M48 69v16m-15 3h30M34 23l10-8m1 21 13-13"/>',
 comb:'<path d="M47 57v26c0 8 13 8 13 0V57"/><rect x="28" y="8" width="52" height="52" rx="23"/><path d="M39 20v27m10-31v35m10-35v35m10-30v26"/>',
 pouch:'<path d="M20 34h57l7 44c1 6-4 11-10 11H24c-6 0-11-5-10-11zM21 35c0-16 54-16 54 0M22 45h52M66 44v13"/><circle cx="66" cy="59" r="3"/>',
 stand:'<rect x="21" y="9" width="44" height="61" rx="7"/><path d="m42 70-11 16h43M58 71l14 15M29 60h28M66 25l15 47H66"/><path d="m39 27 11 8-11 8z"/>',
 box:'<path d="M13 44h70v35c0 5-4 9-9 9H22c-5 0-9-4-9-9zM13 44l12-17h46l12 17M39 46v40M51 20v-9m-9 8 9 5 9-5"/><path d="M24 60h7m20 0h19m-19 11h13"/>',
 mask:'<path d="M12 40c13-16 59-16 72 0l-5 23c-2 11-23 14-31-1-8 15-29 12-31 1zM13 42C-2 25 9 12 25 30m58 12c15-17 4-30-12-12M29 46h7m24 0h7"/>',
 throw:'<path d="M24 14h55v65H24c-17 0-17-22 0-22h55M25 14C8 14 8 36 25 36h54M24 79v9m11-9v9m12-9v9m12-9v9m12-9v9M35 25h32M34 46h32M36 66h29"/>',
 cushion:'<path d="M18 20c16-6 44-6 60 0-7 17-7 39 0 56-17-7-43-7-60 0 7-17 7-39 0-56z"/><path d="M29 30c10-3 27-3 38 0-4 10-4 25 0 35-11-4-27-4-38 0 4-10 4-25 0-35z"/><circle cx="48" cy="47" r="3"/>',
 drink:'<path d="M28 31h45l-7 54H35zM24 29h53M47 28l9-20h15M31 39h38M40 58c9-8 12 8 22 0"/><circle cx="44" cy="74" r="2"/><circle cx="55" cy="78" r="2"/><circle cx="59" cy="69" r="2"/>'
};
export function objectSVG(name){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]??shapes.pouch}</svg>`;}
export function objectImageSVG(name,color){return objectSVG(name).replace('currentColor',color).replace('aria-hidden="true"','width="96" height="96"');}
