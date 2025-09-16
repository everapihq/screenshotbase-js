# @everapi/screenshotbase-js

[![npm version](https://img.shields.io/npm/v/%40everapi%2Fscreenshotbase-js.svg)](https://www.npmjs.com/package/@everapi/screenshotbase-js) [![license](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)

screenshotbase-js: JS Website Screenshot Client

This package is a JavaScript wrapper for screenshotbase.com that aims to make usage of the API as easy as possible in your project.

- Repository: https://github.com/everapihq/screenshotbase-js
- Docs: https://screenshotbase.com

## Documentation

- Full API and SDK docs: https://screenshotbase.com
- Get your API key and start for free: https://screenshotbase.com

## Installation

npm
```bash
npm install --save @everapi/screenshotbase-js
```

yarn
```bash
yarn add @everapi/screenshotbase-js
```

## Import

```js
import Screenshotbase from '@everapi/screenshotbase-js';
```

or use it directly in a Browser:

```html
<script src="path/to/screenshotbase-js/index.umd.js"></script>
```

## Usage

Initialize the API with your API Key (get one for free at screenshotbase.com):

```js
const client = new Screenshotbase('YOUR-API-KEY');
```

Afterwards you can make calls to the API like this:

```js
client.status().then(response => {
  console.log(response);
});

client.take({ url: 'https://bbc.com', format: 'png', full_page: true })
  .then(buffer => {
    // handle ArrayBuffer image data
  });
```

### Endpoints accessible with a free account:

- status
- take

Find out more about our endpoints, parameters and response data structure in the docs.

## License

The MIT License (MIT). Please see License File for more information.
