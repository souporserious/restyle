import { styled } from '../../src/styled.js'
import { createUnitTest } from '../createUnitTest.js'

const css = String.raw

createUnitTest({
  name: 'basic style is applied correctly',
  test: styled('div', { color: 'red' }),
  expect: <div className="a"></div>,
  css: css`
    .a {
      color: red;
    }
  `,
})

const Red = styled('div', {
  color: 'red',
})
const Green = styled('div', {
  color: 'green',
})

createUnitTest({
  name: 'nested styles are applied correctly',
  test: (
    <Red>
      <Green />
    </Red>
  ),
  expect: (
    <div className="a">
      <div className="b"></div>
    </div>
  ),
  css: css`
    .a {
      color: red;
    }
    .b {
      color: green;
    }
  `,
})

createUnitTest({
  name: 'numeric ratios, SVG properties and intrinsic sizes use the correct units',
  test: styled('div', {
    aspectRatio: 1.5,
    fillOpacity: 0.5,
    strokeOpacity: 0.25,
    stopOpacity: 0.8,
    strokeMiterlimit: 5,
    containIntrinsicHeight: 300,
  }),
  expect: <div className="numeric-units" />,
  css: css`
    .numeric-units {
      aspect-ratio: 1.5;
      fill-opacity: 0.5;
      stroke-opacity: 0.25;
      stop-opacity: 0.8;
      stroke-miterlimit: 5;
      contain-intrinsic-height: 300px;
    }
  `,
})
