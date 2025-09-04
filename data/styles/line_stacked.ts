import { Style } from 'geostyler-style';

const lineStacked: Style = {
  name: 'QGIS Style',
  rules: [{
    name: 'QGIS Stacked Line Symbols',
    symbolizers: [
      {
        kind: 'Line',
        color: '#FF00FF',
        width: 3,
        dasharray: [12, 12],
        cap: 'square',
        join: 'round',
        perpendicularOffset: 2,
        opacity: 1
      },
      {
        kind: 'Line',
        color: '#FF00FF',
        width: 3,
        dasharray: [12, 12],
        cap: 'square',
        join: 'round',
        perpendicularOffset: 0,
        opacity: 1
      }
    ]
  }]
} as Style;

export default lineStacked;

