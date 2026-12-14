/**
 * 亮暗模式切换
 * - 首屏的模式由 head 里的内联脚本决定（已选偏好 > 系统偏好）
 * - 这里负责：点击按钮切换并记住选择；未手动选过时跟随系统变化
 */
(function () {
  var root = document.documentElement;
  var button = document.getElementById('theme-toggle');
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  // 读取用户手动保存的偏好；没有则返回 null（表示跟随系统）
  function readSaved() {
    try {
      return localStorage.getItem('theme');
    } catch (e) {
      return null;
    }
  }

  // 当前生效的模式
  function currentMode() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  // 应用模式：写 data-theme，并同步按钮提示文案
  function applyMode(mode) {
    root.setAttribute('data-theme', mode);
    if (button) {
      var label = mode === 'dark' ? '切换到亮色模式' : '切换到暗色模式';
      button.setAttribute('title', label);
      button.setAttribute('aria-label', label);
    }
  }

  // 点击切换，并记住用户的选择
  if (button) {
    button.addEventListener('click', function (event) {
      event.preventDefault();
      var next = currentMode() === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
      applyMode(next);
    });
  }

  // 系统主题变化时：只有用户没手动选过才跟随
  if (media) {
    var onSystemChange = function (event) {
      if (!readSaved()) {
        applyMode(event.matches ? 'dark' : 'light');
      }
    };
    if (media.addEventListener) {
      media.addEventListener('change', onSystemChange);
    } else if (media.addListener) {
      media.addListener(onSystemChange);
    }
  }

  // 页面加载后把按钮文案和当前模式对齐
  applyMode(currentMode());
})();
