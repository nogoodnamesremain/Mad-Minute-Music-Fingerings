//default notes per instrument
const DEFAULT_NOTE_FILTER = {
	"Flute": { notes: ["Bb", "C", "D", "Eb", "F"], range: ["B4", "F5"] },
	"Clarinet": { notes: ["C", "D", "E", "F", "G"], range: ["C4", "G4"] },
	"Saxophone": { notes: ["G", "A", "B", "C", "D"], range: ["G4", "D5"] },
	"Trumpet": { notes: ["C", "D", "E", "F", "G"], range: ["C4", "G4"] },
	"Trombone": { notes: ["Bb", "C", "D", "Eb", "F"], range: ["B2", "F3"] },
	"Mallet Percussion": { notes: ["Bb", "C", "D", "Eb", "F"], range: ["B3", "F4"] },
};
//instrument fingering info
const TRUMPET_FINGERINGS = { //valves for svg reference, partial for advanced
  "F#/3": { valves: [1, 2, 3], partial: "2nd" },
  "Gb/3": { valves: [1, 2, 3], partial: "2nd" },
  "G/3":  { valves: [1, 3],    partial: "2nd" },
  "G#/3": { valves: [2, 3],    partial: "2nd" },
  "Ab/3": { valves: [2, 3],    partial: "2nd" },
  "A/3":  { valves: [1, 2],    partial: "2nd" },
  "A#/3": { valves: [1],       partial: "2nd" },
  "Bb/3": { valves: [1],       partial: "2nd" },
  "B/3":  { valves: [2],       partial: "2nd" },
  "C/4":  { valves: [],        partial: "3rd" },
  "C#/4": { valves: [1, 2, 3], partial: "3rd" },
  "Db/4": { valves: [1, 2, 3], partial: "3rd" },
  "D/4":  { valves: [1, 3],    partial: "3rd" },
  "D#/4": { valves: [2, 3],    partial: "3rd" },
  "Eb/4": { valves: [2, 3],    partial: "3rd" },
  "E/4":  { valves: [1, 2],    partial: "3rd" },
  "F/4":  { valves: [1],       partial: "3rd" },
  "F#/4": { valves: [2],       partial: "3rd" },
  "Gb/4": { valves: [2],       partial: "3rd" },
  "G/4":  { valves: [],        partial: "4th" },
  "G#/4": { valves: [2, 3],    partial: "4th" },
  "Ab/4": { valves: [2, 3],    partial: "4th" },
  "A/4":  { valves: [1, 2],    partial: "4th" },
  "A#/4": { valves: [1],       partial: "4th" },
  "Bb/4": { valves: [1],       partial: "4th" },
  "B/4":  { valves: [2],       partial: "4th" },
  "C/5":  { valves: [],        partial: "5th" },
  "C#/5": { valves: [1, 2],    partial: "5th" },
  "Db/5": { valves: [1, 2],    partial: "5th" },
  "D/5":  { valves: [1],       partial: "5th" },
  "D#/5": { valves: [2],       partial: "5th" },
  "Eb/5": { valves: [2],       partial: "5th" },
  "E/5":  { valves: [],        partial: "5th" },
  "F/5":  { valves: [1],	   partial: "6th" },
  "F#/5": { valves: [2],	   partial: "6th" },
  "Gb/5": { valves: [2],	   partial: "6th" },
  "G/5":  { valves: [],        partial: "6th" },
  "G#/5": { valves: [2,3],	   partial: "8th" },
  "Ab/5": { valves: [2,3],	   partial: "8th" },
  "A/5":  { valves: [1,2],	   partial: "8th" },
  "A#/5": { valves: [1],	   partial: "8th" },
  "Bb/5": { valves: [1],	   partial: "8th" },
  "B/5":  { valves: [2],	   partial: "8th" },
  "C/6":  { valves: [],	   	   partial: "8th" },
  "C#/6": { valves: [2],	   partial: "9th" },
  "Db/6": { valves: [2],	   partial: "9th" },
  "D/6":  { valves: [],		   partial: "9th" },
};

const TROMBONE_FINGERINGS = { //simple character display for positions, partials for advanced
  "E/2": { position: "7", partial: "2nd"},
  "F/2": { position: "6", partial: "2nd"},
  "F#/2": { position: "5", partial: "2nd" },
  "Gb/2": { position:"5", partial: "2nd" },
  "G/2":  { position:"4", partial: "2nd" },
  "G#/2": { position: "3", partial: "2nd" },
  "Ab/2": { position: "3", partial: "2nd" },
  "A/2":  { position: "2", partial: "2nd" },
  "A#/2": { position: "1", partial: "2nd" },
  "Bb/2": { position: "1", partial: "2nd" },
  "B/2":  { position: "7", partial: "3rd" },
  "C/3":  { position: "6", partial: "3rd" },
  "C#/3": { position: "5", partial: "3rd" },
  "Db/3": { position: "5", partial: "3rd" },
  "D/3":  { position: "4", partial: "3rd" },
  "D#/3": { position: "3", partial: "3rd" },
  "Eb/3": { position: "3", partial: "3rd" },
  "E/3":  { position: "2", partial: "3rd" },
  "F/3":  { position: "1", partial: "3rd" },
  "F#/3": { position: "5", partial: "4th" },
  "Gb/3": { position: "5", partial: "4th" },
  "G/3":  { position: "4", partial: "4th" },
  "G#/3": { position: "3", partial: "4th" },
  "Ab/3": { position: "3", partial: "4th" },
  "A/3":  { position: "2", partial: "4th" },
  "A#/3": { position: "2", partial: "4th" },
  "Bb/3": { position: "1", partial: "4th" },
  "B/3":  { position: "4", partial: "5th" },
  "C/4":  { position: "3", partial: "5th" },
  "C#/4": { position: "2", partial: "5th" },
  "Db/4": { position: "2", partial: "5th" },
  "D/4":  { position: "1", partial: "5th" },
  "D#/4": { position: "3", partial: "6th" },
  "Eb/4": { position: "3", partial: "6th" },
  "E/4":  { position: "2", partial: "6th" },
  "F/4":  { position: "1",	partial: "6th" },
};

const FLUTE_FINGERINGS = { //FluteF font combinations
  "C/4":  "z",
  "C#/4": "zz",
  "Db/4": "zz",
  "D/4":  "x",
  "D#/4": "xx",
  "Eb/4": "xx",
  "E/4":  "e",
  "F/4":  "f",
  "F#/4": "ff",
  "Gb/4": "ff",
  "G/4":  "g",
  "G#/4": "gg",
  "Ab/4": "gg",
  "A/4":  "a",
  "A#/4": "aa",
  "Bb/4": "bb",
  "B/4":  "b",
  "C/5":  "c",
  "C#/5": "cc",
  "Db/5": "cc",
  "D/5":  "d",
  "D#/5": "dd",
  "Eb/5": "ee",
  "E/5":  "e",
  "F/5":  "f",
  "F#/5": "ff",
  "G/5":  "g",
  "G#/5": "gg",
  "Ab/5": "gg",
  "A/5":  "a",
  "A#/5": "aa",
  "Bb/5": "bb",
  "B/5":  "b",
  "C/6":  "c",
  "C#/6": "cc",
  "Db/6": "cc",
  "D/6":  "2",
  "D#/6": "22",
  "Eb/6": "33",
  "E/6":  "3",
  "F/6":  "4",
  "F#/6": "44",
};

const CLARINET_SIMPLE_FINGERINGS = {//Legni Clarinet font combinations - Simple fingerings
	"E/3": "1fdsvwjkl;",
	"F/3": "1fdsvjkl;",
	"F#/3": "1fdsvjkl;z",
	"Gb/3": "1fdsvjkl;z",
	"G/3": "1fdsvjkl",
	"G#/3": "1fdsvjklp",
	"Ab/3": "1fdsvjklp",
	"A/3": "1fdsvjk",
	"A#/3": "1fdsvj",
	"Bb/3": "1fdsvj",
	"B/3": "1fdsvk",
	"C/4": "1fdsv",
	"C#/4": "1fdsva",
	"Db/4": "1fdsva",
	"D/4": "1fdv",
	"D#/4": "1fdvm",
	"Eb/4": "1fdvm",
	"E/4": "1fv",
	"F/4": "1v",
	"F#/4": "1f;",
	"Gb/4": "1f;",
	"G/4": "1",
	"G#/4": "1g",
	"Ab/4": "1g",
	"A/4": "1t",
	"A#/4": "1tv",
	"Bb/4": "1tv",
	"B/4": "1fdsvwjkl;b",
	"C/5": "1fdsvjkl;b",
	"C#/5": "1fdsvjkl;bz",
	"Db/5": "1fdsvjkl;bz",
	"D/5": "1fdsvjklb",
	"D#/5": "1fdsvjklbp",
	"Eb/5": "1fdsvjklbp",
	"E/5": "1fdsvjkb",
	"F/5": "1fdsvjb",
	"F#/5": "1fdsvkb",
	"Gb/5": "1fdsvkb",
	"G/5": "1fdsvb",
	"G#/5": "1fdsvab",
	"Ab/5": "1fdsvab",
	"A/5": "1fdvb",
	"A#/5": "1fdvmb",
	"Bb/5": "1fdvmb",
	"B/5": "1fvb",
	"C/6": "1vb",
	"C#/6": "1vdsjkb",
	"Db/6": "1vdsjkb",
	"D/6": "1vdsjpb",
	"D#/6": "1vdsjpib",
	"Eb/6": "1vdsjpib",
	"E/6": "1vdspb",
	"F/6": "1vdspzb",
	"F#/6": "1vdpb",
};

const CLARINET_ADVANCED_FINGERINGS = {//Legni font combinations - Advanced fingerings
	"E/3": "!fdsvwjkl;",
	"F/3": "!fdsvjkl;",
	"F#/3": "!fdsvjkl;z",
	"Gb/3": "!fdsvjkl;z",
	"G/3": "!fdsvjkl",
	"G#/3": "!fdsvjklp",
	"Ab/3": "!fdsvjklp",
	"A/3": "!fdsvjk",
	"A#/3": "!fdsvj",
	"Bb/3": "!fdsvj",
	"B/3": "!fdsvk",
	"C/4": "!fdsv",
	"C#/4": "!fdsva",
	"Db/4": "!fdsva",
	"D/4": "!fdv",
	"D#/4": "!fdvm",
	"Eb/4": "!fdvm",
	"E/4": "!fv",
	"F/4": "!v",
	"F#/4": "!f;",
	"Gb/4": "!f;",
	"G/4": "!",
	"G#/4": "!g",
	"Ab/4": "!g",
	"A/4": "!t",
	"A#/4": "!tv",
	"Bb/4": "!tv",
	"B/4": "!fdsvwjkl;b",
	"C/5": "!fdsvjkl;b",
	"C#/5": "!fdsvjkl;bz",
	"Db/5": "!fdsvjkl;bz",
	"D/5": "!fdsvjklb",
	"D#/5": "!fdsvjklbp",
	"Eb/5": "!fdsvjklbp",
	"E/5": "!fdsvjkb",
	"F/5": "!fdsvjb",
	"F#/5": "!fdsvkb",
	"Gb/5": "!fdsvkb",
	"G/5": "!fdsvb",
	"G#/5": "!fdsvab",
	"Ab/5": "!fdsvab",
	"A/5": "!fdvb",
	"A#/5": "!fdvmb",
	"Bb/5": "!fdvmb",
	"B/5": "!fvb",
	"C/6": "!vb",
	"C#/6": "!vdsjkb",
	"Db/6": "!vdsjkb",
	"D/6": "!vdsjpb",
	"D#/6": "!vdsjpib",
	"Eb/6": "!vdsjpib",
	"E/6": "!vdspb",
	"F/6": "!vdspzb",
	"F#/6": "!vdpb",
};

const SAX_SIMPLE_FINGERINGS = {//Legni font combinations - Simple fingerings
	"Bb/3": "3fdszjkl;",
	"B/3": "3fdsqjkl;",
	"C/4": "3fdsjkl;",
	"C#/4": "3fdsxjkl;",
	"Db/4": "3fdsxjkl;",
	"D/4": "3fdsjkl",
	"D#/4": "3fdsjklp",
	"Eb/4": "3fdsjklp",
	"E/4": "3fdsjk",
	"F/4": "3fdsj",
	"F#/4": "3fdsk",
	"Gb/4": "3fdsk",
	"G/4": "3fds",
	"G#/4": "3fdsa",
	"Ab/4": "3fdsa",
	"A/4": "3fd",
	"A#/4": "3fdm",
	"Bb/4": "3fdm",
	"B/4": "3f",
	"C/5": "3d",
	"C#/5": "3",
	"Db/5": "3",
	"D/6": "3vfdsjkl",
	"D#/6": "3vfdsjklp",
	"Eb/6": "3vfdsjklp",
	"E/6": "3vfdsjk",
	"F/6": "3vfdsj",
	"F#/6": "3vfdsk",
	"Gb/6": "3vfdsk",
	"G/6": "3vfds",
	"G#/6": "3vfdsa",
	"Ab/6": "3vfdsa",
	"A/6": "3vfd",
	"A#/6": "3vfdm",
	"Bb/6": "3vfdm",
	"B/64": "3vf",
	"C/6": "3vd",
	"C#/6": "3v",
	"Db/6": "3v",
	"D/6": "3vb",
	"D#/6": "3vbg",
	"Eb/6": "3vbg",
	"E/6": "3vbgh",
};

const SAX_ADVANCED_FINGERINGS = {//Legni font combinations - Advanced fingerings
	"Bb/3": "2fdszjkl;",
	"B/3": "2fdsqjkl;",
	"C/4": "2fdsjkl;",
	"C#/4": "2fdsxjkl;",
	"Db/4": "2fdsxjkl;",
	"D/4": "2fdsjkl",
	"D#/4": "2fdsjklp",
	"Eb/4": "2fdsjklp",
	"E/4": "2fdsjk",
	"F/4": "2fdsj",
	"F#/4": "2fdsk",
	"Gb/4": "2fdsk",
	"G/4": "2fds",
	"G#/4": "2fdsa",
	"Ab/4": "2fdsa",
	"A/4": "2fd",
	"A#/4": "2fdm",
	"Bb/4": "2fdm",
	"B/4": "2f",
	"C/5": "2d",
	"C#/5": "2",
	"Db/5": "2",
	"D/6": "2vfdsjkl",
	"D#/6": "2vfdsjklp",
	"Eb/6": "2vfdsjklp",
	"E/6": "2vfdsjk",
	"F/6": "2vfdsj",
	"F#/6": "2vfdsk",
	"Gb/6": "2vfdsk",
	"G/6": "2vfds",
	"G#/6": "2vfdsa",
	"Ab/6": "2vfdsa",
	"A/6": "2vfd",
	"A#/6": "2vfdm",
	"Bb/6": "2vfdm",
	"B/64": "2vf",
	"C/6": "2vd",
	"C#/6": "2v",
	"Db/6": "2v",
	"D/6": "2vb",
	"D#/6": "2vbg",
	"Eb/6": "2vbg",
	"E/6": "2vbgh",
};

const MALLET_FINGERINGS = {//SVG reference for which bar to fill in
	"F/3" : 6,
	"F#/3" : 7,
	"Gb/3" : 7,
	"G/3" : 8,
	"G#/3" : 9,
	"Ab/3" : 9,
	"A/3" : 10,
	"A#/3" : 11,
	"Bb/3" : 11,
	"B/3" : 12,
	"C/4" : 1,
	"C#/4" : 2,
	"Db/4" : 2,
	"D/4" : 3,
	"D#/4" : 4,
	"Eb/4" : 4,
	"E/4" : 5,
	"F/4" : 6,
	"F#/4" : 7,
	"Gb/4" : 7,
	"G/4" : 8,
	"G#/4" : 9,
	"Ab/4" : 9,
	"A/4" : 10,
	"A#/4" : 11,
	"Bb/4" : 11,
	"B/4" : 12,
	"C/5" : 1,
	"C#/5" : 2,
	"Db/5" : 2,
	"D/5" : 3,
	"D#/5" : 4,
	"Eb/5" : 4,
	"E/5" : 5,
	"F/5" : 6,
	"F#/5" : 7,
	"Gb/5" : 7,
	"G/5" : 8,
	"G#/5" : 9,
	"Ab/5" : 9,
	"A/5" : 10,
	"A#/5" : 11,
	"Bb/5" : 11,
	"B/5" : 12,
	"C/5" : 1,
	"C#/5" : 2,
	"Db/5" : 2,
	"D/5" : 3,
	"D#/5" : 4,
	"Eb/5" : 4,
	"E/5" : 5,
	"F/5" : 6,
	"F#/5" : 7,
	"Gb/5" : 7,
	"G/5" : 8,
	"G#/5" : 9,
	"Ab/5" : 9,
	"A/5" : 10,
	"A#/5" : 11,
	"Bb/5" : 11,
	"B/5" : 12,
	"C/6" : 1,
	"C#/6" : 2,
	"Db/6" : 2,
	"D/6" : 3,
	"D#/6" : 4,
	"Eb/6" : 4,
	"E/6" : 5,
	"F/6" : 6,
	"F#/6" : 7,
};
var FingeringChartRender = {
	mallets: function(pitch) {
		var fillColour = [];
		for(let i=1; i<13; i++){
			fillColour[i] = (i===pitch) ? "#000000" : "#ffffff";
		}
	return `
		<div class="fingering-wrapper mallet-fingering-wrapper">
		<svg xmlns="https://www.w3.org/2000/svg" viewBox="0 0 640 320" width="100%" height="100%">
		<g id="frame-rails" stroke="#000000" stroke-width="5" stroke-linecap="round">
			<line x1="35" y1="40" x2="60" y2="42" />
			<line x1="120" y1="47" x2="136" y2="48" />
			<line x1="196" y1="52" x2="288" y2="58" />
			<line x1="348" y1="62" x2="364" y2="63" />
			<line x1="424" y1="68" x2="440" y2="69" />
			<line x1="500" y1="73" x2="525" y2="75" />
			<line x1="35" y1="110" x2="60" y2="110" />
			<line x1="120" y1="110" x2="136" y2="110" />
			<line x1="196" y1="110" x2="288" y2="110" />
			<line x1="348" y1="110" x2="364" y2="110" />
			<line x1="424" y1="110" x2="440" y2="110" />
			<line x1="500" y1="110" x2="525" y2="110" />
			<line x1="16" y1="185" x2="22" y2="185" />
			<line x1="82" y1="184" x2="98" y2="184" />
			<line x1="158" y1="183" x2="174" y2="183" />
			<line x1="234" y1="182" x2="250" y2="182" />
			<line x1="310" y1="181" x2="326" y2="181" />
			<line x1="386" y1="180" x2="402" y2="180" />
			<line x1="462" y1="179" x2="478" y2="179" />
			<line x1="538" y1="178" x2="550" y2="178" />  
			<line x1="16" y1="259" x2="22" y2="259" />
			<line x1="82" y1="253" x2="98" y2="251" />
			<line x1="158" y1="245" x2="174" y2="243" />
			<line x1="234" y1="237" x2="250" y2="235" />
			<line x1="310" y1="229" x2="326" y2="227" />
			<line x1="386" y1="221" x2="402" y2="219" />
			<line x1="462" y1="213" x2="478" y2="211" />
			<line x1="538" y1="205" x2="550" y2="203" />
		</g>
		<g id="natural-bars" stroke="#000000" stroke-width="8" stroke-linejoin="round">
			<rect id="bar-C" x="26" y="125" width="52" height="170" rx="6" fill=${fillColour[1]} /> 
			<rect id="bar-D" x="102" y="127" width="52" height="161" rx="6" fill=${fillColour[3]} />
			<rect id="bar-E" x="178" y="129" width="52" height="152" rx="6" fill=${fillColour[5]} />
			<rect id="bar-F" x="254" y="131" width="52" height="143" rx="6" fill=${fillColour[6]} />
			<rect id="bar-G" x="330" y="133" width="52" height="134" rx="6" fill=${fillColour[8]} />
			<rect id="bar-A" x="406" y="135" width="52" height="125" rx="6" fill=${fillColour[10]} />  
			<rect id="bar-B" x="482" y="137" width="52" height="116" rx="6" fill=${fillColour[12]} />    
		</g>  
		<g id="accidental-bars" stroke="#000000" stroke-width="8" stroke-linejoin="round">
			<rect id="bar-Cs" x="64" y="25" width="52" height="145" rx="6" fill=${fillColour[2]} /> 
			<rect id="bar-Ds" x="140" y="28" width="52" height="138" rx="6" fill=${fillColour[4]} />    
			<rect id="bar-Fs" x="292" y="34" width="52" height="126" rx="6" fill=${fillColour[7]} />  
			<rect id="bar-Gs" x="368" y="37" width="52" height="120" rx="6" fill=${fillColour[9]} />    
			<rect id="bar-As" x="444" y="40" width="52" height="114" rx="6" fill=${fillColour[11]} />
		</g>
		</svg>
		</div>
	`;
	},
	trumpet: function(pressedValves = [], options = {}) {
	const { showLabels = true, showPartial = false, partialText = "" } = options;

	const circles = [1, 2, 3].map((valveNum, index) => {
		const cx = 20 + index * 35; // Positions circles at x = 20, 55, 90
		const pressedClass = pressedValves.includes(valveNum) ? "pressed" : "";
		const label = showLabels
		? `<text x="${cx}" y="46" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#333333">${valveNum}</text>`
		: "";

		return `
		<circle class="valve valve-${valveNum} ${pressedClass}" cx="${cx}" cy="20" r="13" />
		${label}
		`;
	}).join("");

	const partialHTML = showPartial
		? `<div class="partial-line">Partial: <span>${partialText || "______"}</span></div>`
		: "";

	return `
		<div class="fingering-wrapper">
		<svg class="fingering-chart trumpet-chart" viewBox="0 0 110 52" width="110" height="52" xmlns="https://www.w3.org/2000/svg">
			${circles}
		</svg>
		${partialHTML}
		</div>
	`;
	},
	trombone: function(position, options = {}) {
	const { showLabels = true, showPartial = false, partialText = "" } = options;
	const partialHTML = showPartial
		? `<div class="partial-line">Partial: <span>${partialText || "____"}</span></div>`
		: "";

	const glyph = position ? `<div class="trombone-fingering">Position: ${position} ${partialHTML}</div>` : `<div class="trombone-fingering">Position: ____ ${partialHTML}</div>`;
	return glyph;

	},
	flute: function(fingering) {
		if (fingering === undefined) {
			console.error("No FluteF glyph mapped for note:", note);
			return $("<span>").addClass("flute-fingering missing").text("?");
		}
		const glyph = fingering ? `<span class="flute-fingering"><p><p><p>${fingering}</p></p></p></span>` : `<span class="flute-fingering">______</span>`;
		return glyph;
	},
	clarinet: function(fingering) {
		if (fingering === undefined) {
			console.error("No Clarinet glyph mapped for note:", note);
			return $("<span>").addClass("clarinet-fingering missing").text("?");
		}

		const glyph = fingering ? `<span class="clarinet-fingering">${fingering}</span>` : `<span class="clarinet-fingering">______</span>`;
		return glyph;
	},
	saxophone: function(fingering) {
		if (fingering === undefined) {
			console.error("No Saxophone glyph mapped for note:", note);
			return $("<span>").addClass("saxophone-fingering missing").text("?");
		}

		const glyph = fingering ? `<span class="saxophone-fingering">${fingering}</span>` : `<span class="saxophone-fingering">______</span>`;
		return glyph;
	}
	


}

var MadMinuteUtlities = {
	Range: function(rangeArray) {
		this.range = rangeArray;
	},
	//clef: treble, bass, alto, tenor
	//startingNote: null || note in range null == beginning
	//selector: 1, 2
	populateClef: function(clef, startingNote, input) {
		var selector, range;
		switch(clef) {
			case 'treble':
				//selector = (input === 1) ? MadMinute.$treble1 : MadMinute.$treble2;
				selector = (input === 'low') ? MadMinute.$treble1 : MadMinute.$treble2;
				range = MadMinuteUtlities.findModifiedRange(startingNote, MadMinuteUtlities.getInstrumentRange(clef));
				break;
			case 'bass':
				selector = (input === 'low') ? MadMinute.$bass1 : MadMinute.$bass2;
				range = MadMinuteUtlities.findModifiedRange(startingNote, MadMinuteUtlities.getInstrumentRange(clef));
				break;
			case 'tenor':
				selector = (input === 'low') ? MadMinute.$tenor1 : MadMinute.$tenor2;
				range = MadMinuteUtlities.findModifiedRange(startingNote, MadMinuteUtlities.getInstrumentRange(clef));
				break;
			case 'alto':
				selector = (input === 'low') ? MadMinute.$alto1 : MadMinute.$alto2;
				range = MadMinuteUtlities.findModifiedRange(startingNote, MadMinuteUtlities.getInstrumentRange(clef));
				break;
		}
		selector.empty();
		$.each(range, function(index, value) {
			selector.append('<option value="'+ value + '">' + value + '</option>')
		});
	},
	findActiveRanges: function() {
		var instrActive, trActive, baActive, teActive, alActive, activeArrayStatus;
		instrActive = MadMinute.$instrument.hasClass('active') ? 1 : 0;
		trActive = MadMinute.$treble.hasClass('active') ? 1 : 0;
		baActive = MadMinute.$bass.hasClass('active') ? 1 : 0;
		teActive = MadMinute.$alto.hasClass('active') ? 1 : 0;
		alActive = MadMinute.$tenor.hasClass('active') ? 1 : 0;
		return activeArrayStatus = [instrActive, trActive, baActive, teActive, alActive];
	},
	findPossibleShades: function(activeButtons) {
		var squareClasses = ['off'];
		squareClasses.push('trebleShade');		
		return squareClasses;
	},

	findModifiedRange: function(startingNote, range) {
		var newRange;
		if (startingNote == null) {
			return newRange = range;
		}
		else {
			for (var i = 0; i < range.length; i++ ) {
				if (range[i] === startingNote) {
					newRange =  range.slice(i, range.length);
					return newRange;
				}
			}
		}
	},
	noteValue: function(note) {
		var noteValues = { "C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3, "E": 4, "F": 5, "F#": 6, "G": 7, "G#": 8, "Ab": 8, "A": 9, "A#": 10, "Bb":10, "B": 11 };
		var parts = /^([A-G](?:#|b)?)(\d+)$/.exec(note);

		if (!parts || noteValues[parts[1]] === undefined) {
			return NaN;
		}

		return parseInt(parts[2], 10) * 12 + noteValues[parts[1]];
	},

	getInstrumentRange: function(clef) {
		var range = MadMinute[clef + 'Range'].range;
		var instrument = MadMinute.$instrument.val();
		var instrumentRange = MadMinute.instrumentRanges[instrument];
		var lowestNote = instrumentRange ? MadMinuteUtlities.noteValue(instrumentRange.low) : MadMinuteUtlities.noteValue('E1');
		var highestNote = instrumentRange ? MadMinuteUtlities.noteValue(instrumentRange.high) : MadMinuteUtlities.noteValue('B6');
		var selectedLowestNote = MadMinute.$lowrange.val();

		if (selectedLowestNote) {
			lowestNote = Math.max(lowestNote, MadMinuteUtlities.noteValue(selectedLowestNote));
		}

		return $.grep(range, function(note) {
			var value = MadMinuteUtlities.noteValue(note);

			return value >= lowestNote && value <= highestNote;
		});
	},
	getInstrumentNotes: function() {
		var instrument = MadMinute.$instrument.val();
		var instrumentRange = MadMinute.instrumentRanges[instrument];
		var lowestNote = instrumentRange ? MadMinuteUtlities.noteValue(instrumentRange.low) : MadMinuteUtlities.noteValue('E1');
		var highestNote = instrumentRange ? MadMinuteUtlities.noteValue(instrumentRange.high) : MadMinuteUtlities.noteValue('B6');

		return $.grep(MadMinute.allRangeNotes, function(note) {
			var value = MadMinuteUtlities.noteValue(note);
			return value >= lowestNote && value <= highestNote;
		});
	},
	getNotesBetween: function(notes, low, high) {
		var lowIndex = notes.indexOf(low);
		var highIndex = notes.indexOf(high);

		if (lowIndex === -1 || highIndex === -1 || lowIndex > highIndex) {
			return [];
		}

		return notes.slice(lowIndex, highIndex + 1);
		},
	getCount: function() {
		var length = $("#layout .layout-square").length;
		var unchecked = 0;
		for (var i = 0; i < length; i++) {
			if ($("#layout .layout-square").eq(i).hasClass('off')) {
				unchecked++
			}
		}
		return length - unchecked;
	},
	getNote: function(clef, filteredNotes) {
		var lowRange = MadMinute.$lowrange;
		var highRange = MadMinute.$highrange;
		if (!lowRange || !highRange || !filteredNotes || !filteredNotes.length) {
			return null;
		}

		var lowestNote = lowRange.val();
		var highestNote = highRange.val();
		if (!lowestNote || !highestNote) {
			return null;
		}

		var lowestValue = MadMinuteUtlities.noteValue(lowestNote);
		var highestValue = MadMinuteUtlities.noteValue(highestNote);
		if (!isFinite(lowestValue) || !isFinite(highestValue) || lowestValue > highestValue) {
			return null;
		}

		var lowestOctave = parseInt(/\d+$/.exec(lowestNote)[0], 10);
		var highestOctave = parseInt(/\d+$/.exec(highestNote)[0], 10);
		var candidates = [];

		for (var octave = lowestOctave; octave <= highestOctave; octave++) {
			for (var i = 0; i < filteredNotes.length; i++) {
				var candidate = filteredNotes[i] + octave;
				var candidateValue = MadMinuteUtlities.noteValue(candidate);

				if (candidateValue >= lowestValue && candidateValue <= highestValue) {
					candidates.push(candidate);
				}
			}
		}

		if (!candidates.length) {
			return null;
		}

		return candidates[Math.floor(Math.random() * candidates.length)];
	},
	getKeys: function() {
		var keys = [];
		for (var i = 0; i < 15; i++) {
			if ($(".key-signature").eq(i).hasClass("active")) {
				keys.push(MadMinute.allKeys[i])
			}
		}
		return keys;
	},
	getNotes: function() {
		var notes = [];
		$(".note-filter.active").each(function() {
			var note = $(this).data("note");
			if (note) {
				notes.push(note);
			}
		});
		return notes;
	},
};
var MadMinute = {
	init: function() {
		this.cacheElements();
		this.refreshInstrumentRanges(true);
		this.updateNoteFilter(this.$instrument.val());
		this.bindEvents();
		this.render();
	},
	cacheElements: function() {
		this.$create = $("#create");
		this.$selectAll = $("#select-all");
		this.$instrument = $("#instrument");
		this.$lowrange = $("#lowrange");
		this.$highrange = $("#highrange");
		this.$treble = $("#treble-button");
		this.$bass = $("#bass-button");
		this.$tenor = $("#tenor-button");
		this.$alto = $("#alto-button");
		this.$trebleRange = $("#treble");
		this.$treble1 = $("#treble-low");
		this.$treble2 = $("#treble-high");
		this.$bass1 = $("#bass-low");
		this.$bass2 = $("#bass-high");
		this.$alto1 = $("#alto-low");
		this.$alto2 = $("#alto-high");
		this.$tenor1 = $("#tenor-low");
		this.$tenor2 = $("#tenor-high");
		this.$bassRange = $("#bass");
		this.$tenorRange = $("#tenor");
		this.$altoRange = $("#alto");
		this.$notes = $("#notes");
		this.$layout = $("#layout");
		this.$toggle = $("#toggle-all");
		this.$count = $("#quiz-count");
		this.$refresh = $("#refresh-worksheet");
		this.$print = $("#print-worksheet");
		this.$del = $("#delete-worksheet");
		this.$bugs = $("#bugs");
		this.$clefSelect = $(".clefSelect");
		this.$sheetTitle = $("#sheet-title");
		this.$sheetDate = $("#sheet-date");
		this.$worksheetType = $("#worksheet-type");
		this.$fingeringStyle = $('#fingering-style');
		this.$noteFilters = $(".note-filter");
		//all the available keys
		this.allKeys = ['Cb', 'Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F', 'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#']
		this.allRangeNotes = [];
		for (var octave = 1; octave <= 7; octave++) {
			$.each(['C', 'D', 'E', 'F', 'G', 'A', 'B'], function(index, letter) {
				MadMinute.allRangeNotes.push(letter + octave);
			});
		}
		//instrument ranges for the instruments in the dropdown
		this.instrumentRanges = {
			'Flute': { low: 'C4', high: 'F6' },
			'Clarinet': { low: 'E3', high: 'F6' },
			'Saxophone': { low: 'B3', high: 'E6' },
			'Trumpet': { low: 'F3', high: 'D6' },
			'Trombone': { low: 'E2', high: 'F4' },
			'Mallet Percussion': { low: 'F3', high: 'F6' }
		};
		this.instrumentClef = {
			'Flute': 'treble',
			'Clarinet': 'treble',
			'Saxophone': 'treble',
			'Trumpet': 'treble',
			'Trombone': 'bass',
			'Mallet Percussion': 'treble'
		}
		//all key selections in booleans map to this.allKeys
		this.keySignatures = [];
		//keys by name to chose randomly from
		this.pickedKeys = [];
		//stores available notes to randomly pick from
		this.pickedNotes = [];
		this.trebleRange = new MadMinuteUtlities.Range(['E3','F3','G3','A3','B3','C4','D4','E4','F4','G4','A4','B4','C5','D5','E5','F5','G5','A5','B5','C6','D6','E6', 'F6', 'G6', 'A6', 'B6']);
		this.bassRange = new MadMinuteUtlities.Range(['E1','F1','G1','A1','B1','C2', 'D2', 'E2', 'F2', 'G2', 'A2', 'B2', 'C3', 'D3', 'E3','F3','G3','A3','B3','C4','D4','E4','F4','G4','A4','B4','C5']);
		this.tenorRange = new MadMinuteUtlities.Range(['C3','D3','E3','F3','G3','A3','B3','C4','D4','E4','F4','G4','A4','B4','C5','D5','E5','F5','G5','A5','B5','C6']);
		this.altoRange = new MadMinuteUtlities.Range(['C3','D3','E3','F3','G3','A3','B3','C4','D4','E4','F4','G4','A4','B4','C5','D5','E5','F5','G5','A5','B5','C6']);
		this.bugCount = 0;
	},
	bindEvents: function() {
		this.$instrument.change(function() {
			MadMinute.refreshInstrumentRanges(true);
			MadMinute.updateNoteFilter(MadMinute.$instrument.val());
			MadMinute.render();
		});
		this.$lowrange.change(function() {
			MadMinute.refreshClefRanges();
			MadMinute.refreshInstrumentRanges();
		});
		this.$highrange.change(function() {
			MadMinute.refreshClefRanges();
		})
		this.$refresh.click(function() {
			MadMinute.renderQuiz();
		});
		this.$print.click(function() {
			window.print();
		});
		this.$del.click(function() {
			MadMinute.$notes.empty().hide();
			$('#controls').hide();
			$('.nav li').show();
			$("#form, .tab-content").show();
		});
		this.$clefSelect.click(function() {
			var correspondingSelector, clef, shade;
			switch (this.id) {
				case 'treble-button':
				correspondingSelector = MadMinute.$trebleRange;
				clef = 'treble';
				shade = 'trebleShade';
				break;
				case 'bass-button':
				correspondingSelector = MadMinute.$bassRange;
				clef = 'bass';
				shade = 'bassShade';
				break;
				case 'alto-button':
				correspondingSelector = MadMinute.$altoRange;
				clef = 'alto';
				shade = 'altoShade';
				break;
				case 'tenor-button':
				clef = 'tenor';
				shade = 'tenorShade';
				correspondingSelector = MadMinute.$tenorRange;
				break;
			}
			correspondingSelector.toggle();
			MadMinuteUtlities.populateClef(clef, null, 'low');
			MadMinuteUtlities.populateClef(clef, null, 'high');
			if ($(this).hasClass('active')) {
				$(".layout-square").removeClass(shade).addClass('off');
				MadMinute.updateCount();
			}
		});
		this.$treble1.change(function() {
			MadMinuteUtlities.populateClef('treble', $(this).val(), 'high');
		});
		this.$bass1.change(function() {
			MadMinuteUtlities.populateClef('bass', $(this).val(), 'high');
		});
		this.$tenor1.change(function() {
			MadMinuteUtlities.populateClef('tenor', $(this).val(), 'high');
		});
		this.$alto1.change(function() {
			MadMinuteUtlities.populateClef('alto', $(this).val(), 'high');
		});
		this.$layout.on('mouseover', '.layout-square', function(e) {
			//selection-single, selection-row
			if ($('#selection-single').hasClass('active')) {
				$(".layout-square").removeClass("animated pulse");
				var thisClasses = $(e.target).attr('class').split(" ");
				var thisClass = thisClasses[1];
				if (thisClass != 'span7') {
					var row = $(e.target).data('row');
					var column = $(e.target).data('column')
					$("[data-row = '" + row + "'][data-column = '"+ column +"']").addClass("animated pulse");
				}
			}
			else {
				$(".layout-square").removeClass("animated pulse");
				var thisClasses = $(e.target).attr('class').split(" ");
				var thisClass = thisClasses[1];
				if (thisClass != 'span7') {
					var row = $(e.target).data('row');
					var column = $(e.target).data('column')
					$("[data-row = '" + row + "']").addClass("animated pulse");
				}
			}
		});
		this.$layout.on('mouseleave', '.layout-square', function(e) {
			var thisClasses = $(e.target).attr('class').split(" ");
			var thisClass = thisClasses[1];
				$(".layout-square").removeClass("animated pulse");
		});
		this.$layout.on('click', '.layout-square', function(e) {
			$(".layout-square").removeClass("animated pulse");
			var thisClasses = $(e.target).attr('class').split(" ");
			var thisClass = thisClasses[1];
			var activeButtons = MadMinuteUtlities.findActiveRanges(e);
			var squareClasses = MadMinuteUtlities.findPossibleShades(activeButtons);

			var indexOfClass = squareClasses.indexOf(thisClass);
			if ($('#selection-single').hasClass('active')) {
				//returns the buttons that are pressed
				//creates an array of possible classes for each square
				if (thisClass != 'span7') {		
					if (indexOfClass + 1 == squareClasses.length) {
						$(e.target).removeClass(thisClass).addClass(squareClasses[0]);
					}
					else {
						$(e.target).removeClass(thisClass).addClass(squareClasses[indexOfClass + 1]);
					}
				
					MadMinute.updateCount();
				}
			}
			//if the selection is set to row
			else {
				var row = $(e.target).data('row');
				if (thisClass != 'span7') {
					if (squareClasses.length > 1) {
						if (indexOfClass + 1 == squareClasses.length) {
							$("[data-row = '" + row + "']").removeClass(thisClass).addClass(squareClasses[0]);
						}
						else {
							$("[data-row = '" + row + "']").removeClass(thisClass).addClass(squareClasses[indexOfClass + 1]);
						}
					}
					else{
						MadMinute.showError('<p>You need to select a clef before you change your layout!</p>')
					}
					MadMinute.updateCount();
				}
			}
		});
		
		this.$selectAll.on('click', function() {
			var $squares = MadMinute.$layout.find('.layout-square');
			var allActive = MadMinuteUtlities.getCount() === $squares.length;
			if(allActive){ //removes all squares if they're all full
				$squares
					.removeClass('trebleShade')
					.addClass('off');
			}
			else { //fills all squares if they're not already
				$squares
					.filter('.off')
					.removeClass('off')
					.addClass('trebleShade');
			}

			MadMinute.updateCount();
		});

		this.$create.on('click', function() {
			var count = MadMinuteUtlities.getCount();
			(count === 0) ? MadMinute.showError('You need at least one note before you create a worksheet') : MadMinute.renderQuiz();
		});

	},
	refreshInstrumentRanges: function(useDefaultRange) {
		if (!this.$instrument.length || !this.$lowrange.length) {
			return;
		}

		var selectedLowestNote = this.$lowrange.val();
		var selectedHighestNote = this.$highrange.val();
		var instrumentNotes = MadMinuteUtlities.getInstrumentNotes();
		var defaultConfig = DEFAULT_NOTE_FILTER[this.$instrument.val()];
		this.$lowrange.empty();
		$.each(instrumentNotes, function(index, note) { //could separate this into separate high/low refreshes - don't have to refresh low when I'm changing low
			MadMinute.$lowrange.append('<option value="' + note + '">' + note + '</option>');
		});
		if (useDefaultRange && defaultConfig && instrumentNotes.indexOf(defaultConfig.range[0]) !== -1) {
			this.$lowrange.val(defaultConfig.range[0]);
		}
		else if (instrumentNotes.indexOf(selectedLowestNote) !== -1) {
			this.$lowrange.val(selectedLowestNote);
		}
		this.$highrange.empty();
		var upperRange = MadMinuteUtlities.findModifiedRange(this.$lowrange.val(), instrumentNotes);
		$.each(upperRange, function(index, note) {
			MadMinute.$highrange.append('<option value="' + note + '">' + note + '</option>');
		});
		if (useDefaultRange && defaultConfig && upperRange.indexOf(defaultConfig.range[1]) !== -1) {
			this.$highrange.val(defaultConfig.range[1]);
		}
		else if (upperRange.indexOf(selectedHighestNote) !== -1) {
			this.$highrange.val(selectedHighestNote);
		}
		this.refreshClefRanges();
	},
	refreshClefRanges: function() {
		var clefs = ['treble', 'bass', 'alto', 'tenor'];
		$.each(clefs, function(index, clef) {
			var lowSelector = MadMinute['$' + clef + '1'];
			var highSelector = MadMinute['$' + clef + '2'];
			var selectedLow = lowSelector.val();
			var selectedHigh = highSelector.val();
			var availableNotes = MadMinuteUtlities.getInstrumentRange(clef);

			MadMinuteUtlities.populateClef(clef, null, 'low');
			if (availableNotes.indexOf(selectedLow) !== -1) {
				lowSelector.val(selectedLow);
			}

			MadMinuteUtlities.populateClef(clef, lowSelector.val(), 'high');
			if (highSelector.find('option[value="' + selectedHigh + '"]').length) {
				highSelector.val(selectedHigh);
			}
		});
	},
	updateCount: function() {
		var count = MadMinuteUtlities.getCount();
		this.$count.html(count + "/24");
	},
	updateNoteFilter: function(instrument) {
		var buttonIds = {
			"C": "C-Natural",
			"D": "D-Natural",
			"E": "E-Natural",
			"F": "F-Natural",
			"G": "G-Natural",
			"A": "A-Natural",
			"B": "B-Natural",
			"C#": "C-Sharp",
			"D#": "D-Sharp",
			"E#": "E-Sharp",
			"F#": "F-Sharp",
			"G#": "G-Sharp",
			"A#": "A-Sharp",
			"B#": "B-Sharp",
			"Cb": "C-Flat",
			"Db": "D-Flat",
			"Eb": "E-Flat",
			"Fb": "F-Flat",
			"Gb": "G-Flat",
			"Ab": "A-Flat",
			"Bb": "B-Flat"
		};
		var defaultConfig = DEFAULT_NOTE_FILTER[instrument];
		var defaults = defaultConfig ? defaultConfig.notes : [];

		this.$noteFilters.removeClass("active");
		$.each(defaults, function(index, note) {
			var buttonId = buttonIds[note];
			if (buttonId) {
				$("#" + buttonId).not(":disabled").addClass("active");
			}
		});
	},
	showError: function(str) {
		$('#error .modal-body').html(str);
		$('#error').modal('show');
	},
	render: function() {
		var dimensions = this.getLayoutDimensions();
		var selectedShades = this.$layout.find('.layout-square').map(function() {
			var square = $(this);
			var shades = ['trebleShade', 'bassShade', 'altoShade', 'tenorShade'];
			for (var i = 0; i < shades.length; i++) {
				if (square.hasClass(shades[i])) {
					return shades[i];
				}
			}
			return 'off';
		}).get();

		this.$layout.empty();
		for (var i = 0; i < dimensions.rows; i++) {
			this.$layout.append("<div id = 'row" + i + "' class='row span7'></div>");
			for (var x = 0; x < dimensions.columns; x++) {
				var index = i * dimensions.columns + x;
				var shade = selectedShades[index] || 'off';
				$("#row" + i).append("<div class='layout-square " + shade + "' data-row='"+ i +"' data-column='" + x + "'></div>");
			}
		}
		this.updateCount();
	},
	getLayoutDimensions: function() {
		var instrument = this.$instrument.val();
		if (instrument === 'Clarinet' || instrument === 'Saxophone') {
			return { rows: 6, columns: 4 };
		}
		return { rows: 4, columns: 6 };
	},
	renderQuiz: function() {
		$('#notes').empty();
		$('#notes').show();
		$('#controls').show();
		$("#form, .tab-content").hide();
		$("ul.nav li").hide();

		var noteArray = [];
		var key;
		var fingeringData;
		var worksheetType = $('input[name="type"]:checked').val();
		this.pickedKeys = MadMinuteUtlities.getKeys();
		//process keysignatures and only bring back ones that are active by name.
		this.pickedNotes = MadMinuteUtlities.getNotes();
		var NoteObject = function(note,clef,key,fingering) { //holds info on the note, clef, and key for each question
			this.note = note;
			this.clef = clef;
			this.key = key;
			this.fingering = fingering;
		};
		if ($("#sheet-date").val()) {
			$("#notes").prepend("<div>Date: <span style='text-decoration: underline'>" + moment($("#sheet-date").val()).format("MMM. D, YYYY") + "</span></div>")
		}
		else{
			$("#notes").prepend("<div>Date: <span style='text-decoration: underline'>" + moment().startOf('day').format("MMM. D, YYYY") + "</span></div>")
		}
		$("#notes").prepend("<div>Name:_____________</div>");
		
	
		if ($("#sheet-title").val()) {
			$("#notes").prepend("<div>" + $("#sheet-title").val() + "</div>")
		}
		else {
			$("#notes").prepend("<div>" + this.$instrument.val() + " " + worksheetType + " Worksheet</div>");
		}

		//$("#form").hide();
		//$(".navbar").hide();
		var questionCount = 0;
		var instrument = this.$instrument.val();
		var layoutDimensions = this.getLayoutDimensions();
		var sideChartLayout = layoutDimensions.columns === 4;
		var questionsPerRow = layoutDimensions.columns;
		var layoutSquares = this.$layout.find('.layout-square');
		var questionLimit = layoutSquares.length;
		var clef = this.instrumentClef[instrument];

		for (var i = 0; i < questionLimit; i++) {
			var rawClass = layoutSquares.eq(i).attr('class').split(" ");
			var clefClass = rawClass[1];
			var note = null;
			
/*			switch(clefClass) {
				case 'trebleShade':
					clefClass = 'treble';
					break;
				case 'bassShade':
					clefClass =  'bass';
					break;
				case 'altoShade':
					clefClass =  'alto';
					break;
				case 'tenorShade':
					clefClass =  'tenor';
					break;
				case 'off': 
					questionCount++
					break;
			}*/ //this is the old way of doing it, but keeping clefClass so I don't have to rewrite rendering. We get clef from the instrument instead of the layout square.
			if (clefClass === 'off') {
				questionCount++;
			} else {
				note = MadMinuteUtlities.getNote(clef, this.pickedNotes);
			}
			if (note !== null && note !== undefined) {
				var noteParts = /^([A-G](?:#|b)?)(\d+)$/.exec(note);
				if (noteParts) {
					note = noteParts[1] + '/' + noteParts[2];
				}
				switch(instrument) {
					case 'Flute':
						fingeringData = FLUTE_FINGERINGS[note];
						break;
					case 'Trumpet':
						fingeringData = TRUMPET_FINGERINGS[note];
						break;
					case 'Trombone':
						fingeringData = TROMBONE_FINGERINGS[note];
						break;
					case 'Clarinet':
						if(this.$fingeringStyle.find('input:checked').val() === 'Simple') {
							fingeringData = CLARINET_SIMPLE_FINGERINGS[note];
						}
						else{
							fingeringData = CLARINET_ADVANCED_FINGERINGS[note];
						}
						break;
					case 'Saxophone':
						if(this.$fingeringStyle.find('input:checked').val() === 'Simple') {
							fingeringData = SAX_SIMPLE_FINGERINGS[note];
						}
						else{
							fingeringData = SAX_ADVANCED_FINGERINGS[note];
						}
						break;
					case 'Mallet Percussion':
						fingeringData = MALLET_FINGERINGS[note];
						break;
					default:
						fingeringData = null;
				}
			}
			else {
				note = null;
				fingeringData = null;
			}
			key = "C";// this.pickedKeys[Math.floor((Math.random()*MadMinute.pickedKeys.length))]; //key selection removed, but keeping this so things don't break. Set to always be C
			var noteInfo = new NoteObject(note, clef, key, fingeringData);
			noteArray.push(noteInfo);

		}
		var total = questionLimit - questionCount;
		$("#notes").append("<div>___ / " + total + "</div>");
		for (var i = 0; i < questionLimit; i++) {
			if (i > 0 && i % questionsPerRow === 0) {
				$("#notes").append('<div class="clear"></div>');
			}
			var chartPosition = sideChartLayout ? 'chart-left' : 'chart-below';
			var question = $('<div>', {
				id: 'note' + i,
				class: (noteArray[i].note === null ? 'qnote' : 'qnote active-question') +
					' ' + chartPosition
			});
			var staffArea = $('<div>', { class: 'staff-area' });
			var chartArea = $('<div>', { class: 'chart-area' });
			var showStaff = worksheetType === 'Identify Fingerings' ||
				(worksheetType === 'Mixed Questions' && Math.random() < 0.5);

			question.append(staffArea, chartArea);
			this.$notes.append(question);

			if (noteArray[i].note !== null) {
				var canvas = $('<canvas style="width:300px"></canvas>').appendTo(staffArea)[0];
				var renderer = new Vex.Flow.Renderer(canvas, Vex.Flow.Renderer.Backends.CANVAS);
				var ctx = renderer.getContext();
				var stave = new Vex.Flow.Stave(10, 0, 140);
				stave.addClef(noteArray[i].clef).addKeySignature(noteArray[i].key).setContext(ctx).draw();
				if(showStaff) {
					var staffNote = new Vex.Flow.StaveNote({
						clef: noteArray[i].clef,
						keys: [noteArray[i].note],
						duration: "w"
					});
					var accidental = /([#b])\//.exec(noteArray[i].note);
					if (accidental) {
						staffNote.addAccidental(0, new Vex.Flow.Accidental(accidental[1]));
					}
					var notes = [staffNote.setStemDirection()];
					var voice = new Vex.Flow.Voice({
						num_beats: 4,
						beat_value: 4,
						resolution: Vex.Flow.RESOLUTION
					});
					voice.addTickables(notes);
					new Vex.Flow.Formatter().joinVoices([voice]).format([voice], 560);
					voice.draw(ctx, stave);
			
				}
			}
			if (noteArray[i].note !== null) {
				var fingering = noteArray[i].fingering;
				switch (this.$instrument.val()) {
					case 'Flute':
						var fingeringChart = FingeringChartRender.flute(
							showStaff || !fingering ? "i" : fingering);
						break;
					case 'Trumpet':
						var fingeringChart = FingeringChartRender.trumpet(
							showStaff || !fingering ? [] : fingering.valves,
							{
								showPartial: this.$fingeringStyle.find('input:checked').val() === 'Advanced',
								partialText: showStaff ? '' : (fingering ? fingering.partial : '')
							}
						);
						break;
					case 'Trombone':
						var fingeringChart = FingeringChartRender.trombone(
							showStaff || !fingering ? "____" : fingering.position,
							{
								showPartial: this.$fingeringStyle.find('input:checked').val() === 'Advanced',
								partialText: showStaff ? '' : (fingering ? fingering.partial : '')
							}
						);
						break;							
					case 'Clarinet':
						if(this.$fingeringStyle.find('input:checked').val() === 'Simple') {
							var fingeringChart = FingeringChartRender.clarinet(
								showStaff || !fingering ? "1" : fingering);
							}
						else{
							var fingeringChart = FingeringChartRender.clarinet(
								showStaff || !fingering ? "!" : fingering);
							}
						break;
					case 'Saxophone':
						if(this.$fingeringStyle.find('input:checked').val() === 'Simple') {
							var fingeringChart = FingeringChartRender.saxophone(
								showStaff || !fingering ? "3" : fingering);
							}
						else{
							var fingeringChart = FingeringChartRender.saxophone(
								showStaff || !fingering ? "2" : fingering);
							}
						break;
					case 'Mallet Percussion':
						var fingeringChart = FingeringChartRender.mallets(
							showStaff || !fingering ? 0 : fingering);
						break;					
						
					default:
					}
				chartArea.append(fingeringChart);
			}
		}
	}
}
$(document).ready(function() {
	$('.nav a').click(function (e) {
  		e.preventDefault();
  		$(this).tab('show');
	});
	MadMinute.init();
});
