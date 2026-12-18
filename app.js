// keep the component import add export before the class

import{
    Component
} from './Component.js';

export class Tooltip extends Component {

}

// import DOMHelper and Tooltip and add export before the class

import { DOMHelper } from '../Utility/DOMHelper.js';
import { Tooltip } from './Tooltip.js';

export class ProjectItem {

}

//Export individual functions alongside (or in addition to) the DOMHelper class

export class DOMHelper {

}

export function clearEventListeners(element) {

}

export function moveElement (elementId, newDestinationSelector) {

}

//importing specific named exports 

import { DOMHelper,moveElement } from '../Utility/DOMHelper.'

//bundling all named exports into a single object( * as)

import * as DOMH from '../Utility/DOMHelper.js';

//access them via dot notation 
DOMH.moveElement(prjId, `#${this.type}-projects ul`);

//Using an alias (as) for a named import

import {
     ProjectItem as PrjItem 
    } from './ProjectItem.js';

    //use the alias inside ProjectList.js

new PrjItem(prjItem.id, this.switchProject.bind(this), this.type);

//Use export default for the main class

export function doSomething() {}

export default class {
  // ...
}

//import the default export without curly braces
import Cmp, { doSomething } from './Component.js';

export class Tooltip extends Cmp {
  // ...
}

//assigning a value

const DEFAULT_VALUE = 'MAX';
window.DEFAULT_VALUE = 'MAX';
globalThis.DEFAULT_VALUE = 'MAX';

//Testing scope

console.log(this);

connectDroppable () 
{
    console.log(window.DEFAULT_VALUE);
    console.log(globalThis.DEFAULT_VALUE);
    console.log(globalThis);
}