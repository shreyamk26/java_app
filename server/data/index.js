// server/data/index.js

const module1 = require('./01_EnvironmentSetup');
const module2 = require('./02_Variables');
const module3 = require('./03_ControlFlow');
const module4 = require('./04_Loops');

// --- THE SPACE FOR THE REST OF THE COURSE ---
// (We will uncomment these one by one as we fill the files!)

const module5 = require('./05_ArraysStrings');
const module6 = require('./06_Methods');
const module7 = require('./07_ClassesObjects');
const module8 = require('./08_Encapsulation');
const module9 = require('./09_Inheritance');
const module10 = require('./10_Polymorphism');
const module11 = require('./11_Interfaces');
const module12 = require('./12_ExceptionHandling');
const module13 = require('./13_Collections');
const module14 = require('./14_Multithreading');
const module15 = require('./15_Generics');

const masterCurriculum = [
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
  module9,
  module10,
  module11,
  module12,
  module13,
  module14,
  module15
];

module.exports = masterCurriculum;