
const chai = require('chai');
const assert = chai.assert;

const Translator = require('../components/translator.js');
const t = new Translator();

suite('Unit Tests', () => {
  test('Translate Mangoes are my favorite fruit. to British English', () => {
    const { translation } = t.translate('Mangoes are my favorite fruit.', 'american-to-british');
    assert.include(translation, 'favourite');
  });

  test('Translate I ate yogurt for breakfast. to British English', () => {
    const { translation } = t.translate('I ate yogurt for breakfast.', 'american-to-british');
    assert.include(translation, 'yoghurt');
  });

  test("Translate We had a party at my friend's condo. to British English", () => {
    const { translation } = t.translate("We had a party at my friend's condo.", 'american-to-british');
    assert.notEqual(translation, 'Everything looks good to me!');
  });

  test('Translate Can you toss this in the trashcan for me? to British English', () => {
    const { translation } = t.translate('Can you toss this in the trashcan for me?', 'american-to-british');
    assert.notEqual(translation, 'Everything looks good to me!');
  });

  test('Translate The parking lot was full. to British English', () => {
    const { translation } = t.translate('The parking lot was full.', 'american-to-british');
    assert.notEqual(translation, 'Everything looks good to me!');
  });

  test('Translate Like a high tech Rube Goldberg machine. to British English', () => {
    const { translation } = t.translate('Like a high tech Rube Goldberg machine.', 'american-to-british');
    assert.notEqual(translation, 'Everything looks good to me!');
  });

  test('Translate To play hooky means to skip class or work. to British English', () => {
    const { translation } = t.translate('To play hooky means to skip class or work.', 'american-to-british');
    assert.notEqual(translation, 'Everything looks good to me!');
  });

  test('Translate No Mr. Bond, I expect you to die. to British English', () => {
    const { translation } = t.translate('No Mr. Bond, I expect you to die.', 'american-to-british');
    assert.include(translation, 'No Mr Bond');
  });

  test('Translate Dr. Grosh will see you now. to British English', () => {
    const { translation } = t.translate('Dr. Grosh will see you now.', 'american-to-british');
    assert.include(translation, 'Dr Grosh will see you now.');
  });

  test('Translate Lunch is at 12:15 today. to British English', () => {
    const { translation } = t.translate('Lunch is at 12:15 today.', 'american-to-british');
    assert.include(translation, '12.15');
  });

  test('Translate We watched the footie match for a while. to American English', () => {
    const { translation } = t.translate('We watched the footie match for a while.', 'british-to-american');
    assert.notEqual(translation, 'Everything looks good to me!');
  });

  test('Translate Paracetamol takes up to an hour to work. to American English', () => {
    const { translation } = t.translate('Paracetamol takes up to an hour to work.', 'british-to-american');
    assert.notEqual(translation, 'Everything looks good to me!');
  });

  test('Translate First, caramelise the onions. to American English', () => {
    const { translation } = t.translate('First, caramelise the onions.', 'british-to-american');
    assert.include(translation, 'caramelize');
  });

  test('Translate I spent the bank holiday at the funfair. to American English', () => {
    const { translation } = t.translate('I spent the bank holiday at the funfair.', 'british-to-american');
    assert.notEqual(translation, 'Everything looks good to me!');
  });

  test('Translate I had a bicky then went to the chippy. to American English', () => {
    const { translation } = t.translate('I had a bicky then went to the chippy.', 'british-to-american');
    assert.notEqual(translation, 'Everything looks good to me!');
  });

  test("Translate I've just got bits and bobs in my bum bag. to American English", () => {
    const { translation } = t.translate("I've just got bits and bobs in my bum bag.", 'british-to-american');
    assert.notEqual(translation, 'Everything looks good to me!');
  });

  test('Translate The car boot sale at Boxted Airfield was called off. to American English', () => {
    const { translation } = t.translate('The car boot sale at Boxted Airfield was called off.', 'british-to-american');
    assert.notEqual(translation, 'Everything looks good to me!');
  });

  test('Translate Have you met Mrs Kalyani? to American English', () => {
    const { translation } = t.translate('Have you met Mrs Kalyani?', 'british-to-american');
    assert.include(translation, 'Mrs.');
  });

  test("Translate Prof Joyner of King's College, London. to American English", () => {
    const { translation } = t.translate("Prof Joyner of King's College, London.", 'british-to-american');
    assert.include(translation, 'Prof.');
  });

  test('Translate Tea time is usually around 4 or 4.30. to American English', () => {
    const { translation } = t.translate('Tea time is usually around 4 or 4.30.', 'british-to-american');
    assert.include(translation, '4:30');
  });

  test('Highlight translation in Mangoes are my favorite fruit.', () => {
    const { translation } = t.translate('Mangoes are my favorite fruit.', 'american-to-british', true);
    assert.include(translation, '<span class="highlight">favourite</span>');
  });

  test('Highlight translation in I ate yogurt for breakfast.', () => {
    const { translation } = t.translate('I ate yogurt for breakfast.', 'american-to-british', true);
    assert.include(translation, '<span class="highlight');
  });

  test('Highlight translation in We watched the footie match for a while.', () => {
    const { translation } = t.translate('We watched the footie match for a while.', 'british-to-american', true);
    assert.include(translation, '<span class="highlight');
  });

  test('Highlight translation in Paracetamol takes up to an hour to work.', () => {
    const { translation } = t.translate('Paracetamol takes up to an hour to work.', 'british-to-american', true);
    assert.include(translation, '<span class="highlight');
  });
});
