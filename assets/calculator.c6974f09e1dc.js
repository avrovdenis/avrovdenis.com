(() => {
// Суммы в копейках, проценты в сотых долях процента.
function parseUnits(text) {
  const value = text.trim().replace(/[\s\u00a0\u202f]/gu, '')
  if (!/^\d{1,10}(?:[.,]\d{0,2})?$/.test(value)) return null
  const [whole, fraction=''] = value.split(/[.,]/)
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
}

function formatUnits(amount) {
  const whole = Math.floor(amount / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
  const fraction = amount%100
  return fraction ? whole + ',' + String(fraction).padStart(2,'0') : whole
}

function formatCash(amount) { return formatUnits(amount) + '\u00a0₽' }

function split(amount, people, rate) {
  if (!Number.isSafeInteger(amount) || amount<=0 || amount>999999999999 ||
      !Number.isSafeInteger(people) || people<2 || people>100 ||
      !Number.isSafeInteger(rate) || rate<0 || rate>10000) throw RangeError('Проверьте параметры расчёта')
  const tips = Number((BigInt(amount) * BigInt(rate) + 5000n) / 10000n)
  const total = amount + tips
  const each = Math.floor(total/people), remainder = total%people
  return { tips, total, each, remainder }
}

function sharesText(r,people) {
  if (!r.remainder) return `С каждого по ${formatCash(r.each)}`
  const part=(n,amount) => n===1 ? `1 чел. — ${formatCash(amount)}` : `${n} чел. — по ${formatCash(amount)}`
  return part(people-r.remainder,r.each) + '\n' + part(r.remainder, r.each+1)
}

;(() => {
  const form = document.querySelector('.calc')
  const find = sel => form.querySelector(sel)
  const bill = find('#amount'), count = find('#people'), tip = find('#tip')
  const dec = find('[data-dec]'), inc = find('[data-inc]')
  const presets = [...form.querySelectorAll('[data-percent]')]
  const copy = find('[type=submit]')
  const manual = find('.manual'), notice = find('[role=status]')
  const extra = find('[data-extra]')
  let rate = 0, message = '', timer
  function validate(input, valid, message) {
    const error = find('#'+input.id+'-error')
    error.hidden = valid
    error.textContent = valid?'':message
    input.setAttribute('aria-invalid', String(!valid))
    return valid
  }
  function calculate() {
    clearTimeout(timer)
    manual.hidden = true
    notice.textContent = ''
    copy.querySelector('span').textContent = 'Скопировать расчёт'
    const amount = parseUnits(bill.value)
    const people = /^\d{1,3}$/.test(count.value) ? Number(count.value) : NaN
    const valid = [
      validate(bill,amount!==null && amount>0,'Введите сумму больше нуля, до двух знаков после запятой.'),
      validate(count,people>=2 && people<=100,'Укажите от 2 до 100 человек.'),
      validate(tip,rate!==null && rate>=0 && rate<=10000,'Укажите от 0 до 100 %.')
    ].every(Boolean)
    dec.disabled = people <= 2
    inc.disabled = people >= 100
    copy.disabled = !valid
    extra.hidden = true
    extra.textContent = ''
    find('[data-label]').textContent = 'С каждого'
    if(!valid) {
      find('[data-share]').textContent = '—'
      find('[data-tips]').textContent = '—'
      find('[data-total]').textContent = '—'
      message = ''
      return
    }
    const result = split(amount,people,rate)
    find('[data-share]').textContent = formatCash(result.each)
    find('[data-tips]').textContent = formatCash(result.tips)
    find('[data-total]').textContent = formatCash(result.total)
    if(result.remainder) {
      const base = people-result.remainder
      find('[data-label]').textContent = base===1?'1 чел. вносит':base+' чел. вносят по'
      extra.textContent = (result.remainder===1?'Ещё 1 чел. — ':'Ещё '+result.remainder+' чел. — по ') + formatCash(result.each+1)
      extra.hidden = false
    }
    message = ['Счёт на '+people+' чел. — '+formatCash(amount),
      'Чаевые ('+formatUnits(rate)+' %) — '+formatCash(result.tips),
      'Итого — '+formatCash(result.total), sharesText(result, people)].join('\n')
  }
  function chooseRate(value, custom=false) {
    rate = value
    if (!custom) tip.value = ''
    presets.forEach(b => b.setAttribute('aria-pressed',String(!custom && Number(b.dataset.percent)*100 === rate)))
    tip.parentElement.classList.toggle('chosen',custom)
    calculate()
  }
  function increment(delta) {
    count.value = String(Math.max(2,Math.min(100,(Number(count.value)||2)+delta)))
    calculate()
  }
  inc.addEventListener('click',()=>increment(1))
  dec.addEventListener('click',()=>increment(-1))
  for (const button of presets) button.addEventListener('click', () => chooseRate(Number(button.dataset.percent)*100))
  tip.addEventListener('input',()=> chooseRate(tip.value?parseUnits(tip.value):0,Boolean(tip.value)))
  count.addEventListener('input',calculate)
  for(const input of [count,bill]) input.addEventListener('focus',()=>input.select())
  bill.addEventListener('input',()=>{
    const pos = bill.selectionStart
    const old = bill.value
    if(parseUnits(old)!==null) {
      const digits = old.slice(0,pos).replace(/\s/g,'').length
      bill.value = old.replace(/\s/g,'').replace(/\B(?=(\d{3})+(?!\d))/g,' ')
      let caret=0, seen=0
      while(seen<digits && caret<bill.value.length) if(bill.value[caret++]!==' ') seen++
      bill.setSelectionRange(caret,caret)
    }
    calculate()
  })
  bill.addEventListener('blur',()=>{
    const amount=parseUnits(bill.value)
    if (amount!==null) bill.value=formatUnits(amount).replace(/\s/g,' ')
  })
  form.addEventListener('reset',e=>{
    e.preventDefault()
    bill.value='1 800'
    count.value='3'
    chooseRate(0)
    bill.focus()
  })
  form.addEventListener('submit',async e=>{
    e.preventDefault()
    if(!message) return
    const text=message
    try {
      await navigator.clipboard.writeText(text)
      if(text!==message) return
      copy.querySelector('span').textContent='Расчёт скопирован'
      notice.textContent='Расчёт скопирован'
      clearTimeout(timer)
      timer=setTimeout(()=>{copy.querySelector('span').textContent='Скопировать расчёт'},2400)
    } catch {
      if(text!==message) return
      manual.hidden=false
      const area=find('textarea')
      area.value=text
      area.focus()
      area.select()
    }
  })
  calculate()
  form.hidden=false
})()

})()