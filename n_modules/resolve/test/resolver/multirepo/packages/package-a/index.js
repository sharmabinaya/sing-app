'use strict';

var assert = require('assert');
var path = require('path');
var resolve = require('resolve');

var basedir = __dirname + '/n_modules/@my-scope/package-b';

var expected = path.join(__dirname, '../../n_modules/jquery/dist/jquery.js');

/*
 * preserveSymlinks === false
 * will search NPM package from
 * - packages/package-b/n_modules
 * - packages/n_modules
 * - n_modules
 */
assert.equal(resolve.sync('jquery', { basedir: basedir, preserveSymlinks: false }), expected);
assert.equal(resolve.sync('../../n_modules/jquery', { basedir: basedir, preserveSymlinks: false }), expected);

/*
 * preserveSymlinks === true
 * will search NPM package from
 * - packages/package-a/n_modules/@my-scope/packages/package-b/n_modules
 * - packages/package-a/n_modules/@my-scope/packages/n_modules
 * - packages/package-a/n_modules/@my-scope/n_modules
 * - packages/package-a/n_modules/n_modules
 * - packages/package-a/n_modules
 * - packages/n_modules
 * - n_modules
 */
assert.equal(resolve.sync('jquery', { basedir: basedir, preserveSymlinks: true }), expected);
assert.equal(resolve.sync('../../../../../n_modules/jquery', { basedir: basedir, preserveSymlinks: true }), expected);

console.log(' * all monorepo paths successfully resolved through symlinks');
