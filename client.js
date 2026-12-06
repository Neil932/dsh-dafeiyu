window.__ModuleLoader__.load({
  id: '@neil932/dsh-dafeiyu',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const POS_KEY = 'dsh-dafeiyu:offset:v3';

    const TEXT = {
      zh: {
        lines: ['咕噜咕噜～', '我在呢。', '别卷了，摸会儿鱼吧。', '今天也要加油哦。', '饿了，投喂一下？', '这条鱼在偷看你的代码。', '写不动了就歇会儿。'],
        feed: '投喂', talk: '说句话', sleep: '去睡觉', wake: '叫醒它',
        hide: '收起', show: '叫出来', reset: '回到原位',
        fed: '嚼嚼嚼…谢谢！', back: '我回来了！',
      },
      en: {
        lines: ['Blub blub~', 'I am here.', 'Take a break, fish with me.', 'You can do it today.', 'Hungry. Feed me?', 'This fish is peeking at your code.', 'Rest your eyes for a minute.'],
        feed: 'Feed', talk: 'Say something', sleep: 'Sleep', wake: 'Wake up',
        hide: 'Hide', show: 'Show', reset: 'Reset position',
        fed: 'Nom nom… thanks!', back: 'I am back!',
      },
    };
    const LANG = (typeof navigator !== 'undefined' && /^zh/i.test(navigator.language || '')) ? 'zh' : 'en';
    const t = TEXT[LANG];

    const CSS = [
      '.dafeiyu-anchor{display:inline-flex;align-items:flex-end;justify-content:center;width:68px;height:48px;',
      'position:relative;pointer-events:none;vertical-align:bottom;touch-action:none;}',
      '.dafeiyu-hit{pointer-events:auto;cursor:grab;touch-action:none;display:block;}',
      '.dafeiyu-hit[data-drag="1"]{cursor:grabbing;}',
      '.dafeiyu-fish{width:64px;height:44px;display:block;transform-origin:50% 85%;animation:dafeiyu-bob 3.4s ease-in-out infinite;}',
      '.dafeiyu-hit[data-drag="1"] .dafeiyu-fish{animation-play-state:paused;}',
      '.dafeiyu-fish[data-mood="happy"]{animation:dafeiyu-happy 1.1s ease-in-out infinite;}',
      '.dafeiyu-fish[data-mood="sleep"]{animation:dafeiyu-sleep 5s ease-in-out infinite;}',
      '.dafeiyu-fish[data-mood="eat"]{animation:dafeiyu-eat .55s ease-in-out infinite;}',
      '@keyframes dafeiyu-bob{0%{transform:translateY(0) rotate(-3deg);}50%{transform:translateY(-4px) rotate(3deg);}100%{transform:translateY(0) rotate(-3deg);}}',
      '@keyframes dafeiyu-happy{0%{transform:translateY(0) scale(1);}30%{transform:translateY(-9px) scale(1.06);}60%{transform:translateY(0) scale(.97);}100%{transform:translateY(0) scale(1);}}',
      '@keyframes dafeiyu-sleep{0%{transform:translateY(0) rotate(0deg);}50%{transform:translateY(2px) rotate(-1deg);}100%{transform:translateY(0) rotate(0deg);}}',
      '@keyframes dafeiyu-eat{0%{transform:translateY(0) rotate(0deg);}50%{transform:translateY(-2px) rotate(-4deg);}100%{transform:translateY(0) rotate(0deg);}}',
      '.dafeiyu-tail{transform-origin:47px 22px;animation:dafeiyu-wag 2.2s ease-in-out infinite;}',
      '@keyframes dafeiyu-wag{0%,100%{transform:rotate(0deg);}50%{transform:rotate(9deg);}}',
      '.dafeiyu-bubble{pointer-events:none;position:absolute;left:56px;bottom:40px;max-width:230px;width:max-content;',
      'padding:7px 11px;border-radius:12px;font-size:12.5px;line-height:1.45;white-space:pre-wrap;',
      'background:var(--dsw-alias-bg-elevated,#ffffff);color:var(--dsw-alias-text-primary,#1a1a1a);',
      'border:1px solid var(--dsw-alias-border,rgba(0,0,0,.12));box-shadow:0 6px 20px rgba(0,0,0,.14);',
      'animation:dafeiyu-pop .16s ease-out;}',
      '@keyframes dafeiyu-pop{from{opacity:0;transform:translateY(4px) scale(.96);}to{opacity:1;transform:none;}}',
      '.dafeiyu-menu{pointer-events:auto;position:absolute;left:56px;bottom:40px;min-width:132px;padding:4px;',
      'border-radius:10px;background:var(--dsw-alias-bg-elevated,#ffffff);',
      'border:1px solid var(--dsw-alias-border,rgba(0,0,0,.12));box-shadow:0 10px 28px rgba(0,0,0,.18);}',
      '.dafeiyu-menu button{display:block;width:100%;text-align:left;padding:6px 9px;border:0;border-radius:7px;',
      'background:transparent;color:var(--dsw-alias-text-primary,#1a1a1a);font-size:12.5px;cursor:pointer;}',
      '.dafeiyu-menu button:hover{background:var(--dsw-alias-bg-hover,rgba(0,0,0,.06));}',
      '.dafeiyu-dot{pointer-events:auto;width:28px;height:28px;border-radius:50%;border:1px solid var(--dsw-alias-border,rgba(0,0,0,.15));',
      'background:var(--dsw-alias-bg-elevated,#fff);opacity:.55;cursor:pointer;font-size:14px;line-height:1;padding:0;}',
      '.dafeiyu-dot:hover{opacity:1;}',
      '@media (prefers-reduced-motion:reduce){.dafeiyu-fish,.dafeiyu-tail{animation:none !important;}}',
    ].join('');

    const OFFSET_LIMIT = 320;

    function readOffset() {
      try {
        const raw = window.localStorage.getItem(POS_KEY);
        if (!raw) return { x: 0, y: 0 };
        const v = JSON.parse(raw);
        return {
          x: Math.max(-OFFSET_LIMIT, Math.min(OFFSET_LIMIT, Number(v.x) || 0)),
          y: Math.max(-OFFSET_LIMIT, Math.min(OFFSET_LIMIT, Number(v.y) || 0)),
        };
      } catch (_) {
        return { x: 0, y: 0 };
      }
    }

    function writeOffset(v) {
      try {
        window.localStorage.setItem(POS_KEY, JSON.stringify(v));
      } catch (_) { /* storage unavailable */ }
    }

    function Fish(props) {
      const mood = props.mood;
      const eye = mood === 'sleep'
        ? h('path', { d: 'M13.6 19.5 Q16.5 22 19.4 19.5', fill: 'none', stroke: '#0b1720', strokeWidth: 1.8, strokeLinecap: 'round' })
        : mood === 'happy'
          ? h('path', { d: 'M13.4 21 Q16.5 16.6 19.6 21', fill: 'none', stroke: '#0b1720', strokeWidth: 1.9, strokeLinecap: 'round' })
          : h('g', null,
            h('circle', { cx: 16.5, cy: 19.5, r: 3.4, fill: '#ffffff' }),
            h('circle', { cx: 15.4, cy: 19.5, r: 1.7, fill: '#0b1720' })
          );
      const mouth = mood === 'eat'
        ? h('ellipse', { cx: 11.4, cy: 27.4, rx: 2.4, ry: 2.9, fill: '#0b1720', opacity: 0.75 })
        : h('path', { d: 'M10.5 26 Q13 28.6 16 26.6', fill: 'none', stroke: '#0b1720', strokeWidth: 1.4, strokeLinecap: 'round', opacity: 0.5 });
      const kids = [
        h('g', { key: 'tail', className: 'dafeiyu-tail' },
          h('path', { d: 'M47 22 L62 11 L62 33 Z', fill: '#1f66ad' })
        ),
        h('ellipse', { key: 'body', cx: 28, cy: 23, rx: 20, ry: 14.5, fill: '#2f83d6' }),
        h('ellipse', { key: 'belly', cx: 25, cy: 29, rx: 13.5, ry: 7.5, fill: '#cfe6ff', opacity: 0.9 }),
        h('path', { key: 'fin', d: 'M21 10 Q27 -2 35 9 Z', fill: '#1f66ad' }),
      ];
      kids.push(h('g', { key: 'eye' }, eye));
      kids.push(h('g', { key: 'mouth' }, mouth));
      if (mood === 'sleep') kids.push(h('text', { key: 'zzz', x: 42, y: 7, fontSize: 9, fill: '#7aa7d6' }, 'z'));
      return h('svg', {
        viewBox: '0 0 64 44',
        className: 'dafeiyu-fish',
        'data-mood': mood,
        role: 'img',
        'aria-label': LANG === 'zh' ? '大肥鱼桌宠' : 'Dafeiyu pet',
      }, kids);
    }

    function Pet() {
      const [offset, setOffset] = React.useState(readOffset);
      const [hidden, setHidden] = React.useState(false);
      const [mood, setMood] = React.useState('normal');
      const [bubble, setBubble] = React.useState('');
      const [menu, setMenu] = React.useState(false);
      const [dragging, setDragging] = React.useState(false);

      const offsetRef = React.useRef(offset);
      const dragRef = React.useRef(null);
      const movedRef = React.useRef(false);
      const lastActRef = React.useRef(Date.now());
      const moodTimer = React.useRef(null);

      offsetRef.current = offset;

      const touch = React.useCallback(function () { lastActRef.current = Date.now(); }, []);

      const flashMood = React.useCallback(function (next, ms) {
        setMood(next);
        if (moodTimer.current) window.clearTimeout(moodTimer.current);
        moodTimer.current = window.setTimeout(function () { setMood('normal'); }, ms);
      }, []);

      const say = React.useCallback(function (text) {
        setBubble(text || t.lines[Math.floor(Math.random() * t.lines.length)]);
      }, []);

      React.useEffect(function () {
        const id = window.setInterval(function () {
          setMood(function (cur) {
            if (cur === 'normal' && Date.now() - lastActRef.current > 90000) return 'sleep';
            return cur;
          });
        }, 15000);
        return function () {
          window.clearInterval(id);
          if (moodTimer.current) window.clearTimeout(moodTimer.current);
        };
      }, []);

      React.useEffect(function () {
        if (!bubble) return undefined;
        const id = window.setTimeout(function () { setBubble(''); }, 4200);
        return function () { window.clearTimeout(id); };
      }, [bubble]);

      React.useEffect(function () {
        if (!menu) return undefined;
        const close = function (event) {
          if (event && event.type === 'keydown' && event.key !== 'Escape') return;
          setMenu(false);
        };
        window.addEventListener('pointerdown', close);
        window.addEventListener('keydown', close);
        return function () {
          window.removeEventListener('pointerdown', close);
          window.removeEventListener('keydown', close);
        };
      }, [menu]);

      React.useEffect(function () {
        if (!dragging) return undefined;
        const onMove = function (e) {
          const d = dragRef.current;
          if (!d) return;
          const dx = e.clientX - d.cx;
          const dy = e.clientY - d.cy;
          if (!movedRef.current && Math.abs(dx) + Math.abs(dy) > 6) movedRef.current = true;
          if (!movedRef.current) return;
          setOffset({
            x: Math.max(-OFFSET_LIMIT, Math.min(OFFSET_LIMIT, d.ox + dx)),
            y: Math.max(-OFFSET_LIMIT, Math.min(OFFSET_LIMIT, d.oy + dy)),
          });
        };
        const onUp = function () {
          if (dragRef.current && movedRef.current) writeOffset(offsetRef.current);
          dragRef.current = null;
          setDragging(false);
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
        return function () {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
        };
      }, [dragging]);

      const onPointerDown = function (e) {
        if (e.button === 2) return;
        touch();
        movedRef.current = false;
        dragRef.current = { cx: e.clientX, cy: e.clientY, ox: offset.x, oy: offset.y };
        setDragging(true);
        setMenu(false);
      };

      const onClick = function () {
        touch();
        if (movedRef.current) { movedRef.current = false; return; }
        flashMood('happy', 2600);
        say();
      };

      const onContextMenu = function (e) {
        e.preventDefault();
        touch();
        setBubble('');
        setMenu(function (v) { return !v; });
      };

      const items = [
        { id: 'feed', label: t.feed, run: function () { flashMood('eat', 3000); say(t.fed); } },
        { id: 'talk', label: t.talk, run: function () { flashMood('happy', 2600); say(); } },
        { id: 'sleep', label: mood === 'sleep' ? t.wake : t.sleep, run: function () { setMood(mood === 'sleep' ? 'normal' : 'sleep'); } },
        { id: 'reset', label: t.reset, run: function () { setOffset({ x: 0, y: 0 }); writeOffset({ x: 0, y: 0 }); } },
        { id: 'hide', label: t.hide, run: function () { setHidden(true); } },
      ];

      const transform = offset.x || offset.y
        ? 'translate(' + offset.x + 'px,' + offset.y + 'px)'
        : undefined;

      if (hidden) {
        return h('div', { className: 'dafeiyu-anchor', style: { transform: transform } },
          h('style', { dangerouslySetInnerHTML: { __html: CSS } }),
          h('button', {
            type: 'button',
            className: 'dafeiyu-dot',
            title: t.show,
            'aria-label': t.show,
            onClick: function () { setHidden(false); touch(); say(t.back); },
          }, '🐟')
        );
      }

      return h('div', { className: 'dafeiyu-anchor', style: { transform: transform } },
        h('style', { dangerouslySetInnerHTML: { __html: CSS } }),
        h('div', {
          className: 'dafeiyu-hit',
          'data-drag': dragging ? '1' : '0',
          onPointerDown: onPointerDown,
          onClick: onClick,
          onContextMenu: onContextMenu,
        }, h(Fish, { mood: mood })),
        bubble ? h('div', { className: 'dafeiyu-bubble', role: 'status' }, bubble) : null,
        menu ? h('div', { className: 'dafeiyu-menu', onPointerDown: function (e) { e.stopPropagation(); } },
          items.map(function (item) {
            return h('button', {
              key: item.id,
              type: 'button',
              onClick: function () { item.run(); setMenu(false); touch(); },
            }, item.label);
          })
        ) : null
      );
    }

    class Boundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { failed: false };
      }

      static getDerivedStateFromError() {
        return { failed: true };
      }

      componentDidCatch(err) {
        if (typeof console !== 'undefined' && console.error) console.error('[dafeiyu] crashed:', err);
      }

      render() {
        if (this.state.failed) {
          return h('div', { className: 'dafeiyu-anchor', title: 'dafeiyu crashed' }, '🐟');
        }
        return this.props.children;
      }
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        try {
          ctx.slots.inject('conversation.composer.dock', function () {
            return ctx.slots.register({
              name: 'conversation.composer.dock',
              id: 'dafeiyu-dock',
              order: 5,
            }, function DafeiyuEntry() { return h(Boundary, null, h(Pet)); });
          });
        } catch (err) {
          if (typeof console !== 'undefined' && console.warn) {
            console.warn('[dafeiyu] slot registration failed:', err);
          }
        }
      },
    };
  },
});
