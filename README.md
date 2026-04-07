<div align="center">

# Gon Freecss

**A zero-dependency GON parser for JavaScript.**

[![GitHub](https://img.shields.io/github/license/arzeh/gon-freecss)](https://github.com/arzeh/gon-freecss/blob/main/LICENSE.md)
[![npm](https://img.shields.io/npm/v/gon-freecss?color=crimson&logo=npm&style=flat-square)](https://www.npmjs.com/package/gon-freecss)

</div>

## Description

This library allows you to parse [GON (Glaiel Object
Notation)](https://github.com/TylerGlaiel/GON?tab=readme-ov-file)
structures into JSON.

## Features

-   Parses all constructs: literals, arrays and objects.
-   Supports merging and combining syntax.
-   **Zero dependencies.**

## Installation

``` sh
npm install gon-freecss
yarn add gon-freecss
```

## Usage

``` ts
import parse from 'gon-freecss';

function main() {
  const source = `big_factory {
    name Acme
    size large

    products Corks
    products "Fly Paper"
    products Anvil
  }`;
  const gon = parse(source);
  console.log(gon);
}
```

It will produce the following JSON:

``` json
{
  "big_factory": {
    "name": "Acme",
    "size": "large",
    "products": [
      "Corks",
      "Fly Paper",
      "Anvil"
    ]
  }
}
```
