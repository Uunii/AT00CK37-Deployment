# AT00CK37 Deployment: utility library tests

[![Tests](https://github.com/Uunii/AT00CK37-Deployment/actions/workflows/tests.yml/badge.svg)](https://github.com/Uunii/AT00CK37-Deployment/actions/workflows/tests.yml)
[![Coverage Status](https://coveralls.io/repos/github/Uunii/AT00CK37-Deployment/badge.svg?branch=main)](https://coveralls.io/github/Uunii/AT00CK37-Deployment?branch=main)

Unit tests for the [AT00CK37 JavaScript utility library](https://github.com/petri-rantanen/AT00CK37-3004), run automatically with GitHub Actions. Coverage is reported to Coveralls.

The tests cover the functions that DingDong, a marketplace for small local jobs, would need most from the library.

## Structure

```
src/                     the utility library (copied from the original repository, Apache-2.0)
tests/                   Jest unit tests
.github/workflows/       GitHub Actions workflow
```

## Running the tests

Needs Node.js 24 or newer.

```bash
npm ci
npm test                # run the tests
npm run test:coverage   # run the tests and write coverage/lcov.info
```

## Continuous integration

Every push and pull request starts the `Tests` workflow. It installs Node.js 24 and the packages, runs the tests and sends the coverage report to Coveralls with the `GITHUB_TOKEN` that GitHub provides, so no token is stored in the repository.

Bugs found in the library are reported in the [issue tracker](https://github.com/Uunii/AT00CK37-Deployment/issues).
