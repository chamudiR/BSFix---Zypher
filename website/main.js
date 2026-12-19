{
  // Set this to the team's public contact address to let the form open the visitor's email app.
  const CONTACT_EMAIL = '';

  // Workplan: quarters 1-4 are Year 1, 5-8 are Year 2.
  const outputs = [
    { name: 'Prototype development', note: 'Breeding and composting unit', acts: [
      ['Design and engineer the breeding and composting unit', 1, 1],
      ['Buy materials and assemble components', 2, 3],
      ['Test the prototype', 3, 4],
    ]},
    { name: 'Testing on working farms', note: 'Target: at least 3 farms testing BSFix with positive feedback', acts: [
      ['Agree pilots with partner farms', 5, 5],
      ['Transport and install BSFix units', 5, 6],
      ['Collect user feedback and operating data', 6, 6],
    ]},
    { name: 'Research, lab testing and outreach', note: 'Larval heat and productivity data, awareness campaigns', acts: [
      ['Collect thermal and productivity data', 6, 6],
      ['Run awareness sessions with farm groups and students', 7, 7],
      ['Digital marketing and marketplace launch', 8, 8],
    ]},
  ];

  function quarter(q) { return `Year ${q > 4 ? 2 : 1}, Q${(q - 1) % 4 + 1}`; }

  const gantt = document.getElementById('gantt');
  gantt.insertAdjacentHTML('beforeend', outputs.map(o =>
    `<div class="grow out" role="row"><div role="cell">${o.name} <span>· ${o.note}</span></div><div role="cell"></div></div>` +
    o.acts.map(([label, from, to]) =>
      `<div class="grow" role="row"><div class="lab" role="cell">${label}</div>` +
      `<div class="track${from > 4 ? ' y2' : ''}" role="cell" aria-label="${quarter(from)}${to !== from ? ' to ' + quarter(to) : ''}">` +
      `<i style="left:${(from - 1) * 12.5}%;width:${(to - from + 1) * 12.5}%"></i></div></div>`
    ).join('')
  ).join(''));

  document.getElementById('year').textContent = new Date().getFullYear();

  const form = document.getElementById('form');
  const status = document.getElementById('status');
  const f = id => document.getElementById(id);
  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = f('name').value.trim();
    const email = f('email').value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      status.textContent = 'Please add your name and a valid email address.';
      f(name ? 'email' : 'name').focus();
      return;
    }
    const subject = `BSFix enquiry from ${name} (${f('role').value})`;
    const body = `${f('msg').value.trim()}\n\n${name}\n${email}\n${f('role').value}`;

    if (CONTACT_EMAIL) {
      location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.innerHTML = `Your email app should open with the message ready to send. If it doesn't, write to <b>${esc(CONTACT_EMAIL)}</b>.`;
    } else {
      status.innerHTML = `Thanks, ${esc(name)}. Our contact address will be published here soon. Here is your message to keep:<pre>${esc(subject + '\n\n' + body)}</pre>`;
    }
  });
}
