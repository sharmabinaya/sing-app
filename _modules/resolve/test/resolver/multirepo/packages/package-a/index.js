'use strict';

var assert = require('assert');
var path = require('path');
var resolve = require('resolve');

var basedir = __dirname + '/_modules/@my-scope/package-b';

var expected = path.join(__dirname, '../../_modules/jquery/dist/jquery.js');

/*
 * preserveSymlinks === false
 * will search NPM package from
 * - packages/package-b/_modules
 * - packages/_modules
 * - _modules
 */
assert.equal(resolve.sync('jquery', { basedir: basedir, preserveSymlinks: false }), expected);
assert.equal(resolve.sync('../../_modules/jquery', { basedir: basedir, preserveSymlinks: false }), expected);

/*
 * preserveSymlinks === true
 * will search NPM package from
 * - packages/package-a/_modules/@my-scope/packages/package-b/_modules
 * - packages/package-a/_modules/@my-scope/packages/_modules
 * - packages/package-a/_modules/@my-scope/_modules
 * - packages/package-a/_modules/_modules
 * - packages/package-a/_modules
 * - packages/_modules
 * - _modules
 */
assert.equal(resolve.sync('jquery', { basedir: basedir, preserveSymlinks: true }), expected);
assert.equal(resolve.sync('../../../../../_modules/jquery', { basedir: basedir, preserveSymlinks: true }), expected);

console.log(' * all monorepo paths successfully resolved through symlinks');
