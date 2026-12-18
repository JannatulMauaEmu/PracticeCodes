const secretTag = Symbol('secretTag');

const store = {
  items: ['alpha', 'beta', 'gamma'],
  [secretTag]: 'internal-meta',
  *[Symbol.iterator]() {
    for (const item of this.items) {
      yield item;
    }
  },
};

const guardedStore = new Proxy(store, {
  get(target, prop, receiver) {
    if (prop === 'items') {
      console.log('Accessing items via Proxy get trap');
    }
    return Reflect.get(target, prop, receiver);
  },
});

console.log([...guardedStore]); 




//proxy trap
const internalTag = Symbol('internalTag');

const collection = {
  values: [10, 20, 30],
  [internalTag]: 'meta-only',
  *[Symbol.iterator]() {
    for (const value of this.values) {
      yield value;
    }
  },
};

const observedCollection = new Proxy(collection, {
  get(target, prop, receiver) {
    if (prop === 'values') {
      console.log('Intercepted read of values via Proxy get trap');
    }
    return Reflect.get(target, prop, receiver);
  },
});

console.log([...observedCollection]); 


const uidSymbol = Symbol('uid');
const duplicateDescSymbol = Symbol('uid');

console.log(uidSymbol === duplicateDescSymbol); 

const user = {
  name: 'Jannatul',
  role: 'Developer',
  [uidSymbol]: 'usr_98421',
};

console.log(user[uidSymbol]);
console.log(Object.keys(user)); 
console.log(Object.getOwnPropertySymbols(user)); 

const sharedSessionKey = Symbol.for('app.sessionId');
console.log(Symbol.for('app.sessionId') === sharedSessionKey); 
console.log(Symbol.keyFor(sharedSessionKey)); 

//customizing built-in 
const customCollection = {
  items: ['one', 'two', 'three'],
  baseValue: 100,

  get [Symbol.toStringTag]() {
    return 'CustomCollection';
  },


  [Symbol.toPrimitive](hint) {
    if (hint === 'number') {
      return this.baseValue + this.items.length;
    }
    if (hint === 'string') {
      return `CustomCollection(${this.items.join(', ')})`;
    }
    return this.items.length;
  },

  *[Symbol.iterator]() {
    for (const item of this.items) {
      yield item;
    }
  },
};

console.log(Object.prototype.toString.call(customCollection)); 
console.log(+customCollection); 
console.log(`${customCollection}`); 
console.log([...customCollection]); 

// Custom iterable object implementing [Symbol.iterator] and a manual iterator object
const range = {
  from: 1,
  to: 5,
  step: 1,

  [Symbol.iterator]() {
    let current = this.from;
    const end = this.to;
    const step = this.step;

    return {
      next() {
        if (current <= end) {
          const result = { value: current, done: false };
          current += step;
          return result;
        }
        return { value: undefined, done: true };
      },
    };
  },
};

for (const num of range) {
  console.log(num); 
}

console.log([...range]); 
const manualIterator = range[Symbol.iterator]();
console.log(manualIterator.next());
console.log(manualIterator.next()); 

function* numberSequence(start = 1, end = 5, step = 1) {
  for (let current = start; current <= end; current += step) {
    yield current;
  }
}

for (const value of numberSequence(1, 5, 2)) {
  console.log(value); 
}

console.log([...numberSequence(10, 13)]); 

const taskQueue = {
  tasks: ['fetch-data', 'parse-coords', 'render-map'],
  *[Symbol.iterator]() {
    for (const task of this.tasks) {
      yield task;
    }
  },
};

const stepGen = taskQueue[Symbol.iterator]();
console.log(stepGen.next()); 
console.log(stepGen.next()); 

// 1. Built-in iterables work directly with for...of, spread [...], and manual iterators
const builtInSet = new Set(['read', 'write', 'execute']);
const builtInMap = new Map([
  ['host', 'localhost'],
  ['port', 8080],
]);
const text = 'ABC';

console.log([...builtInSet]); 
console.log([...builtInMap.entries()]); 
console.log([...text]); 

function* combineStreams(primaryList, secondarySet, prefix = '') {
  yield* primaryList;
  yield* secondarySet;
  if (prefix) {
    yield `${prefix}-done`;
  }
}

const combined = [...combineStreams(['init'], builtInSet, 'stream')];
console.log(combined); 
const gen = combineStreams(['step-1', 'step-2', 'step-3'], new Set());
console.log(gen.next()); 
console.log(gen.return('stopped-early')); 
console.log(gen.next()); 


// Inspecting, reading, setting, and deleting properties via Reflect
const courseMeta = {
  module: 'Symbols, Iterators, Generators, Reflect & Proxy',
  lectureNumber: 7,
  get summary() {
    return `${this.module} — Lecture ${this.lectureNumber}`;
  },
};

console.log(Reflect.has(courseMeta, 'module')); 
console.log(Reflect.get(courseMeta, 'summary')); 

const customContext = { module: 'Custom Module', lectureNumber: 99 };
console.log(Reflect.get(courseMeta, 'summary', customContext)); 
const updated = Reflect.set(courseMeta, 'lectureNumber', 7);
console.log('Set succeeded:', updated); 

const deleted = Reflect.deleteProperty(courseMeta, 'lectureNumber');
console.log('Delete succeeded:', deleted);
class Session {
  constructor(topic) {
    this.topic = topic;
  }
}

const session = Reflect.construct(Session, ['Reflect API']);
console.log(session.topic); 

const formatted = Reflect.apply(String.prototype.toUpperCase, session.topic, []);
console.log(formatted);

