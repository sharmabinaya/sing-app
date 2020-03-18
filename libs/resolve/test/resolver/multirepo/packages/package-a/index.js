'use strict';

var assert = require('assert');
var path = require('path');
var resolve = require('resolve');

var basedir = __dirname + '/modules/@my-scope/package-b';

var expected = path.join(__dirname, '../../modules/jquery/dist/jquery.js');

/*
 * preserveSymlinks === false
 * will search NPM package from
 * - packages/package-b/modules
 * - packages/modules
 * - modules
 */
assert.equal(resolve.sync('jquery', { basedir: basedir, preserveSymlinks: false }), expected);
assert.equal(resolve.sync('../../modules/jquery', { basedir: basedir, preserveSymlinks: false }), expected);

/*
 * preserveSymlinks === true
 * will search NPM package from
 * - packages/package-a/modules/@my-scope/packages/package-b/modules
 * - packages/package-a/modules/@my-scope/packages/modules
 * - packages/package-a/modules/@my-scope/modules
 * - packages/package-a/modules/modules
 * - packages/package-a/modules
 * - packages/modules
 * - modules
 */
assert.equal(resolve.sync('jquery', { basedir: basedir, preserveSymlinks: true }), expected);
assert.equal(resolve.sync('../../../../../modules/jquery', { basedir: basedir, preserveSymlinks: true }), expected);

console.log(' * all monorepo paths successfully resolved through symlinks');
