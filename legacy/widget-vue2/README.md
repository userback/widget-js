# @userback/vue2
The official NPM module for embedding the [Userback.io](https://userback.io) widget into your Vue2 or Vue3 application. If you are using Vue3 we also have [@userback/vue](https://github.com/userback/widget-js/tree/develop/widget-vue)

## Installation
`npm i @userback/vue2` or `yarn add @userback/vue2`

## Quickstart
To use the Userback plugin you just need to utilize `Vue.use` and provide your token like so:
``` javascript
import Vue from 'vue';
import UserbackPlugin from '@userback/vue2';

Vue.use(UserbackPlugin, { token: USERBACK_TOKEN });
new Vue({ render: (h) => h(App) }).$mount('#app');
```

You can access the Userback api via the `Vue.prototype.$userback` object:
``` vue
<template>
  <div id="app">
    <button type="button" v-on:click="$userback.open('bug')">Open Bugs</button>
    <button type="button" v-on:click="$userback.open('general', 'screenshot')">Screenshot me!</button>
  </div>
</template>
```

## Nuxt
We also support the Nuxt framework and have an [example](https://github.com/userback/widget-js/tree/809d9b8b2c61c41b918b3b77328a2cea04ceed37/examples/nuxt2) of it's usage within a project.

``` javascript
// plugins/userback.client.js
import UserbackPlugin from '@userback/vue2';
Vue.use(UserbackPlugin, { token: process.env.USERBACK_TOKEN });
```

For more information about available configuration settings and and functions available, see our [Javascript API](https://docs.userback.io/docs/javascript-sdk)
