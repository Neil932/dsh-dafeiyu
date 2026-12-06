window.__ModuleLoader__.load({
  id: '@neil932/dsh-dafeiyu',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const STYLE = [
      '.dafeiyu-pet{display:flex;align-items:flex-end;justify-content:center;width:40px;height:44px;pointer-events:none;}',
      '.dafeiyu-pet__fish{width:30px;height:30px;transform-origin:50% 85%;animation:dafeiyu-bob 3.6s ease-in-out infinite;}',
      '@keyframes dafeiyu-bob{0%{transform:translateY(0) rotate(-4deg);}50%{transform:translateY(-5px) rotate(4deg);}100%{transform:translateY(0) rotate(-4deg);}}',
      '@media (prefers-reduced-motion:reduce){.dafeiyu-pet__fish{animation:none;}}',
    ].join('');

    function Fish() {
      return h('svg', {
        viewBox: '0 0 64 64',
        className: 'dafeiyu-pet__fish',
        'aria-hidden': 'true',
        focusable: 'false',
      },
        h('path', { d: 'M47 32 L62 21 L62 43 Z', fill: '#1f66ad' }),
        h('ellipse', { cx: 28, cy: 33, rx: 20, ry: 14.5, fill: '#2f83d6' }),
        h('ellipse', { cx: 25, cy: 39, rx: 13.5, ry: 7.5, fill: '#cfe6ff', opacity: 0.9 }),
        h('path', { d: 'M21 20 Q27 8 35 19 Z', fill: '#1f66ad' }),
        h('circle', { cx: 16.5, cy: 29.5, r: 3.4, fill: '#ffffff' }),
        h('circle', { cx: 15.4, cy: 29.5, r: 1.7, fill: '#0b1720' }),
        h('path', {
          d: 'M10.5 36 Q13 38.5 16 36.5',
          fill: 'none',
          stroke: '#0b1720',
          strokeWidth: 1.4,
          strokeLinecap: 'round',
          opacity: 0.5,
        }),
      );
    }

    function DafeiyuPet() {
      return h('div', { className: 'dafeiyu-pet' },
        h('style', { dangerouslySetInnerHTML: { __html: STYLE } }),
        h(Fish),
      );
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'dafeiyu',
          order: 5,
        }, DafeiyuPet));
      },
    };
  },
});
