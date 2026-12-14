const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const script = fs.readFileSync('static/js/app.js', 'utf8');

function initialize({ bar = true, privateAfter } = {}) {
  const events = {};
  const classes = new Set();
  const fixedBar = bar ? {
    classList: {
      toggle(name, enabled) {
        if (enabled) classes.add(name);
        else classes.delete(name);
      }
    }
  } : null;
  const trigger = { addEventListener: (name, callback) => { events[name] = callback; } };
  const privateElement = { style: { display: 'none' } };
  const triggerText = { textContent: '' };
  const document = {
    currentScript: {
      dataset: { privateAfter },
      hasAttribute: () => privateAfter !== undefined
    },
    querySelector: () => fixedBar,
    querySelectorAll: () => [privateElement],
    getElementById: (id) => id === 'privateTrigger' ? trigger : triggerText
  };
  const window = {
    scrollY: 0,
    addEventListener: (name, callback) => { events[name] = callback; }
  };
  vm.runInNewContext(script, {
    document,
    window,
    getComputedStyle: (element) => element.style
  });
  return { events, classes, window, privateElement, triggerText };
}

test('fixed bar follows scroll direction after the threshold', () => {
  const { events, classes, window } = initialize();
  window.scrollY = 19;
  events.scroll();
  assert.equal(classes.has('fixed-bar-hidden'), false);
  window.scrollY = 20;
  events.scroll();
  assert.equal(classes.has('fixed-bar-hidden'), true);
  window.scrollY = 0;
  events.scroll();
  assert.equal(classes.has('fixed-bar-hidden'), false);
});

test('optional private content is shown and the trigger text is replaced', () => {
  const { events, privateElement, triggerText } = initialize({ privateAfter: 'Done' });
  events.click();
  assert.equal(privateElement.style.display, 'block');
  assert.equal(triggerText.textContent, 'Done');
});

test('optional elements and settings are not required', () => {
  const { events } = initialize({ bar: false });
  assert.equal(events.scroll, undefined);
  assert.equal(events.click, undefined);
});
