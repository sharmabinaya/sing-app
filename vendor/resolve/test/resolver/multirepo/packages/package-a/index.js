'use strict';

var assert = require('assert');
var path = require('path');
var resolve = require('resolve');

var basedir = __dirname + '/vendor/@my-scope/package-b';

var expected = path.join(__dirname, '../../vendor/jquery/dist/jquery.js');

/*
 * preserveSymlinks === false
 * will search NPM package from
 * - packages/package-b/vendor
 * - packages/vendor
 * - vendor
 */
assert.equal(resolve.sync('jquery', { basedir: basedir, preserveSymlinks: false }), expected);
assert.equal(resolve.sync('../../vendor/jquery', { basedir: basedir, preserveSymlinks: false }), expected);

/*
 * preserveSymlinks === true
 * will search NPM package from
 * - packages/package-a/vendor/@my-scope/packages/package-b/vendor
 * - packages/package-a/vendor/@my-scope/packages/vendor
 * - packages/package-a/vendor/@my-scope/vendor
 * - packages/package-a/vendor/vendor
 * - packages/package-a/vendor
 * - packages/vendor
 * - vendor
 */
assert.equal(resolve.sync('jquery', { basedir: basedir, preserveSymlinks: true }), expected);
assert.equal(resolve.sync('../../../../../vendor/jquery', { basedir: basedir, preserveSymlinks: true }), expected);

console.log(' * all monorepo paths successfully resolved through symlinks');
