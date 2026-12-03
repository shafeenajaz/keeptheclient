(function () {
  var clientsInput = document.getElementById('sim-clients');
  var retainerInput = document.getElementById('sim-retainer');
  var monthsInput = document.getElementById('sim-months');

  var clientsVal = document.getElementById('sim-clients-val');
  var retainerVal = document.getElementById('sim-retainer-val');
  var monthsVal = document.getElementById('sim-months-val');
  var baseLtvEl = document.getElementById('sim-base-ltv');
  var newLtvEl = document.getElementById('sim-new-ltv');
  var totalLiftEl = document.getElementById('sim-total-lift');
  var liftBadgeEl = document.getElementById('sim-lift-badge');

  function formatUSD(n) {
    return '$' + n.toLocaleString('en-US');
  }

  function updateSimulator() {
    var clients = parseInt(clientsInput.value, 10);
    var retainer = parseInt(retainerInput.value, 10);
    var extraMonths = parseInt(monthsInput.value, 10);
    var baseMonths = 8;

    var baseLtv = retainer * baseMonths;
    var newLtv = retainer * (baseMonths + extraMonths);
    var totalLift = clients * retainer * extraMonths;
    var pctLift = Math.round((extraMonths / baseMonths) * 100);

    clientsVal.textContent = String(clients);
    retainerVal.textContent = formatUSD(retainer);
    monthsVal.textContent = '+' + extraMonths + ' mo';
    baseLtvEl.textContent = formatUSD(baseLtv);
    newLtvEl.textContent = formatUSD(newLtv);
    totalLiftEl.textContent = '+' + formatUSD(totalLift);
    liftBadgeEl.querySelector('span').textContent = '+' + pctLift + '% LTV';
  }

  if (clientsInput && retainerInput && monthsInput) {
    clientsInput.addEventListener('input', updateSimulator);
    retainerInput.addEventListener('input', updateSimulator);
    monthsInput.addEventListener('input', updateSimulator);
    updateSimulator();
  }

  var roleTabs = document.querySelectorAll('.role-tab');
  var rolePanels = document.querySelectorAll('.role-panel');

  roleTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var targetId = tab.getAttribute('aria-controls');
      roleTabs.forEach(function (t) {
        var isSelected = t === tab;
        t.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        t.setAttribute('tabindex', isSelected ? '0' : '-1');
        if (isSelected) {
          t.classList.add('bg-light-primary', 'text-light-on-primary');
          t.classList.remove('text-light-on-surface-muted');
        } else {
          t.classList.remove('bg-light-primary', 'text-light-on-primary');
          t.classList.add('text-light-on-surface-muted');
        }
      });
      rolePanels.forEach(function (panel) {
        if (panel.id === targetId) {
          panel.classList.remove('hidden');
          panel.classList.add('grid');
        } else {
          panel.classList.add('hidden');
          panel.classList.remove('grid');
        }
      });
    });
  });
})();
