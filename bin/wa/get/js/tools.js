`use strict`;

class Tools {

  constructor () {

    this.call = new XMLHttpRequest;

    this.synonyms = [[`\f`, ``], [`\n`, ``], [`\t`, ``], [`\r`, ``], [`'`, `u0027`], [`"`, `u0022`], [`/`, `u002f`], [`&`, `u0026`]];
  }

  yScale (Arg) {

    let AY, B1, B2 = 0, RH;

    Arg[1] = parseFloat(Arg[1]);

    if (Arg[0] < 1 && Arg[0] !== 0) {

      let Float = Arg[0].toString().split(`.`);

            for (let A = 0; A < Float[1].length; A++) {

                if (Float[1][A] !== `0`) {B2 = A; break;}
            }

            RH = Float[1][B2]/Math.pow(10, B2+1);

            AY = parseFloat(Arg[1].toString().substr(0, B2+3));
        }

        if (Arg[0] > 1) {

            B2 = Arg[0].toFixed().length;

            RH = parseInt(Arg[0].toString()[0])*Math.pow(10, B2-1);

            B1 = Arg[1].toFixed().length; 

            if (B1 === B2) { B2 = B2-1 } //PATCH WORK ALERT!

            AY = parseInt(Arg[1].toString().substr(0, B1-B2))*Math.pow(10, B2);
        }

        if (Arg[0] === 0) {

            RH = 0; 

            AY = 0
        }

        return [RH, AY];
  }

  plotSave (Arg) {

    let Plane = document.createElement(`canvas`);

    let Span = Arg[0];

    Plane.width = Span[0];

    Plane.height = Span[1];

    let Context = Plane.getContext(`2d`);

    Context.fillStyle = `#000`;

    Context.fillRect(0, 0, Span[0], Span[1]);

    Context.fillStyle = `#fff`;

    Context.font = `10.88pt aspg`;

    Context.fillText(`SJV – SOJAVA:${Arg[1].plot[0][0]}–${Arg[1].plot[0][1]} ${Clients.plotXSplit} –`, 24, 24);

    Context.font = `8.88pt aspg`;

    Context.fillText(`By Anonymous ${new Date().toGMTString()}`, 24, 48);

    Context.lineWidth = 1.75;

    Context.beginPath();

    Context.moveTo(24, 72);

    Context.lineTo(Span[0] - 24, 72);

    Context.lineTo(Span[0] - 24, Span[1] - 48);

    Context.lineTo(24, Span[1] - 48);

    Context.closePath();

    Context.strokeStyle = `#1e1e1e`;

    Context.stroke();

    Context.beginPath();

    Context.moveTo(24, Span[1]*.80 - 48);

    Context.lineTo(Span[0] - 24, Span[1]*.80 - 48);

    Context.stroke()


    Context.lineWidth = 1;

    Context.moveTo(24, Span[1] - 48 -24);

    Context.lineTo(Span[0] - 24, Span[1] - 48 -24);


    Context.moveTo(24, Span[1] - 48 -54);

    Context.lineTo(Span[0] - 24, Span[1] - 48 -54);


    Context.stroke();

    Context.strokeStyle = `#1e1e1e`;

    Context.lineWidth = 1;

    Context.beginPath();

    Context.moveTo((Span[0]*.8)-48, 72);

    Context.lineTo((Span[0]*.8)-48, Span[1] - 48);

    Context.stroke();

    let Y = Span[1]*.75 + 72;

    let HL = [], Vols = [];

    let CAV = 0, RH = 0;

    let AZ = Arg[2];

    let Split = Constants.ival[Clients.plotXSplit];

    AZ[1].forEach(K => {

      if (K[2].length > 0) {

        HL.push(K[2][0]); 

        HL.push(K[2][1]);

        Vols.push(K[3]);
      }
    });

    HL.sort((A, B) => {return B - A});

    AZ[1].sort((A, B) => {return A[0] - B[0]}).forEach((K, i) => {

      Context.fillStyle = `#fff`;

    Context.strokeStyle = `#1e1e1e`;

      if (Clients.plotXSplit === `1D` && new Date(K[0]).getDate() === 1) {

        Context.beginPath();

        Context.moveTo(i*7.12+24, 72);

        Context.lineTo(i*7.12+24, Span[1]*.80 - 48);

        Context.stroke();

        Context.font = `9.88px aspg`;

        Context.fillText(this.formatplanex([K[0], Split.abs, Split.sub]), (i*7.12) + Split.tox+24, Span[1] - 48 - 32);
      }

      if (K[2].length > 0) {

        //SVG[2].push([`line`, {id: `g${K[0]}`, x1: i*7.125 + .05, y1: .15*Y + ((HL[0] - K[2][0])*.35*Y)/(HL[0] - HL[HL.length - 1]), x2: i*7.125 + .05, y2: .15*Y + ((HL[0] - K[2][1])*.35*Y)/(HL[0] - HL[HL.length - 1]), stroke: (K[1][0] > K[1][1])? `#e3415d`: `#6bc679`, [`stroke-width`]: .95}]);
        
        let OC = this.typen(this.coats(K[1]));

        OC.sort((A, B) => {return B - A});
        
        //SVG[3].push([`rect`, {id: `g${K[0]}`, x: (i*7.125) - 2, y: .15*Y + ((HL[0] - OC[0])*.35*Y)/(HL[0] - HL[HL.length - 1]), width: 4.25, height: ((OC[0] - OC[1])*.35*Y)/(HL[0] - HL[HL.length - 1]), fill: (K[1][0] > K[1][1])? `#e3415d`: `#000`, stroke: (K[1][0] > K[1][1])? `#e3415d`: `#6bc679`, [`stroke-width`]: 1}]);
        
        //S//VG[10].push([`rect`, {x: (i*7.125) - 2, y: `${102 - (K[3]*100)/Vols[0]}%`, width: 4.25, height: `${(K[3]*100)/Vols[0] - 3}%`, fill: (K[1][0] > K[1][1])? `#e3415d`: `#000`, stroke: (K[1][0] > K[1][1])? `#e3415d`: `#6bc679`, [`stroke-width`]: 1}]);
      
        Context.beginPath();

        if (K[1][0] > K[1][1]) {

          Context.strokeStyle = `#e3415d`;}     

        else if (K[1][0] < K[1][1])  {

          Context.strokeStyle = `#6bc679`;}

        Context.moveTo(i*7.125 + .05 +24, .15*Y + ((HL[0] - K[2][0])*.35*Y)/(HL[0] - HL[HL.length - 1])+72);

        Context.lineTo(i*7.125 + .05 +24, .15*Y + ((HL[0] - K[2][1])*.35*Y)/(HL[0] - HL[HL.length - 1])+72);

        Context.stroke();

        if (K[1][0] > K[1][1]) {

          Context.strokeStyle = `#e3415d`;

          Context.fillStyle = `#e3415d`;

          Context.fillRect(((i*7.125) - 2)+24, .15*Y + ((HL[0] - OC[0])*.35*Y)/(HL[0] - HL[HL.length - 1])+72, 4.25, ((OC[0] - OC[1])*.35*Y)/(HL[0] - HL[HL.length - 1])); 
        }     

        else if (K[1][0] < K[1][1])  {

          Context.strokeStyle = `#6bc679`;

          Context.fillStyle = `#000`; 

          Context.fillRect(((i*7.125) - 2)+24, .15*Y + ((HL[0] - OC[0])*.35*Y)/(HL[0] - HL[HL.length - 1])+72, 4.25, ((OC[0] - OC[1])*.35*Y)/(HL[0] - HL[HL.length - 1]));      
        
          Context.fill()

          Context.strokeRect(((i*7.125) - 2)+24, .15*Y + ((HL[0] - OC[0])*.35*Y)/(HL[0] - HL[HL.length - 1])+72, 4.25, ((OC[0] - OC[1])*.35*Y)/(HL[0] - HL[HL.length - 1]));      
        }
      }
    });

    RH = HL[0] - HL[HL.length - 1]; CAV = 2;

    let YScale = [(this.yScale([RH/CAV, HL[0]])[0]), this.yScale([RH/CAV, HL[HL.length - 1]])[1],  this.yScale([RH/CAV, HL[0]])[1]];

    for (let A = 0; A < Math.ceil(((YScale[2]/*+YScale[0]*/)-(YScale[1]-YScale[0]))/YScale[0])+1; A++) {

      let AY = (this.yScale([RH/CAV, HL[0]])[0]*1 + this.yScale([RH/CAV, HL[0]])[1]) - this.yScale([RH/CAV, HL[0]])[0]*A;

      Context.strokeStyle = `#1e1e1e`;

      Context.beginPath();

      Context.moveTo(24, (.15*Y + ((HL[0] - (AY))*.35*Y)/(HL[0] - HL[HL.length - 1])) + 72.5);

      Context.lineTo((Span[0]*.8)-48, (.15*Y + ((HL[0] - (AY))*.35*Y)/(HL[0] - HL[HL.length - 1])) + 72.5);

      Context.stroke();

      Context.strokeStyle = `#fff`;

      Context.beginPath();

      Context.moveTo((Span[0]*.8)-48, .15*Y + ((HL[0] - (AY))*.35*Y)/(HL[0] - HL[HL.length - 1]) + 72.5);

      Context.lineTo((Span[0]*.8)+8-48, .15*Y + ((HL[0] - (AY))*.35*Y)/(HL[0] - HL[HL.length - 1]) + 72.5);

      Context.stroke();

      Context.font = `10.88px insvg`;

      Context.fillText(AY, (Span[0]*.8)+20-48, .15*Y + ((HL[0] - (AY))*.35*Y)/(HL[0] - HL[HL.length - 1]) + 4 + 72);
    }

    Context.font = `10.88px insvg`;

    Context.fillText(`https://sojava.xyz/trade/${Arg[1].plot[0][0]}_${Arg[1].plot[0][1]}`, 24, Span[1] - 24);

    let dataURL = Plane.toDataURL(`image/png`);

    document.querySelector(`#do_mdl img`).setAttribute(`src`, dataURL)
  }

  coats (types) { return JSON.stringify(types); }

  plains (Raw)  {

        this.synonyms.slice(4).forEach(Regex => {

            Raw = Raw.replace(new RegExp(Regex[1], `g`), Regex[0]);
        });

        return Raw;
  }

  pull (Arg) {

        this.call.open(`POST`, Arg[0], true);

        this.call.setRequestHeader(`Content-Type`, `application/json`);

        this.call.send(JSON.stringify(Arg[1]));

        return this.call;
  }

  slim (String) {

    if (!String || String.length < 1 || String.match(/^(\s+)$/)) return;

    return String;
  }

  typen (coat) { return JSON.parse(coat); }

  formatplanex (Arg) {

    let String = new Date(Arg[0]).toTimeString();

        if (Arg[1] === 60000*30 || Arg[1] === 60000*60 || Arg[1] === 60000*60*24) {String = new Date(Arg[0]).toDateString()}

        return `${String.substr(Arg[2][0], Arg[2][1])}`;
  }
}

Tools = new Tools();

let Clients = sessionStorage;

const Constants = {

  fiat: [
    [`AUD`, `australian dollar`], 
    [`CAD`, `canadian dollar`], 
    [`CHF`, `swiss franc`], 
    [`GBP`, `sterling pound`], 
    [`EUR`, `Euro`], 
    [`KES`, `kenya shilling`], 
    [`NOK`, `norwegian krone`], [`SEK`, `swedish krone`],
    [`ZAR`, `south african rand`]],

  ival: {
        [`1M`]: {
                abs: 60000,
                C: 15, 
                sub: [0, 5],
                tox: -14 /*text offset x*/},
        [`3M`]: {
                abs: 60000*3,
                C: 20, 
                sub: [0, 5], 
                tox: -14},
        [`5M`]: {
                abs: 60000*5,
                C: 24, 
                sub: [0, 5], 
                tox: -14},
        [`15M`]: {
                abs: 60000*15,
                C: 24, 
                sub: [0, 5], 
                tox: -14},
        [`30M`]: {
                abs: 60000*30,
                C: 24, 
                sub: [8, 2], 
                tox: -6},
        [`1H`]: {
                abs: 60000*60,
                C: 24, 
                sub: [8, 2],
                tox: -6},
        [`1D`]: {
                abs: 60000*60*24,
                C: 31, 
                sub: [4, 3],
                tox: -12}
  },

  SVG: {
        ADA: `tokens/ada`,
        AUD: `flags/au`,
        AVAX: `tokens/avax`,
        BCH: `tokens/bch`,
        BTC: `tokens/btc`,
        BNB: `tokens/bnb`,
        CAD: `flags/ca`,
        CHF: `flags/ch`,
        CNY: `flags/cn`,
        DOGE: `tokens/doge`,
        DOT: `tokens/dot`,
        ETH: `tokens/eth`,
        EUR: `flags/eu`,
        FDUSD: `tokens/fdusd`,
        GBP: `flags/uk`,
        INR: `flags/in`,
        JPY: `flags/jp`,
        KES: `flags/ke`,
        SOL: `tokens/sol`,
        LTC: `tokens/ltc`, 
        NOK: `flags/no`,
        NZD: `flags/nz`,
        POL: `tokens/pol`, 
        SEK: `flags/se`,
        SHIB: `tokens/shib`,
        USD: `flags/us`,
        USDC: `tokens/usdc`,
        USDT: `tokens/usdt`,
        XRP: `tokens/xrp`,
        XTZ: `tokens/xtz`,
        ZAR: `flags/za`
  },

  wallet: {
        BTC: [`Bitcoin`, `BTC`], 
        //ETH: [`Ethereum`, `ERC20`],
        POL: [`Matic`, `ERC20`], 
        USDT: [`TetherUS`, `TRC20`]}
}