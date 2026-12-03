class Selectors {
  constructor(name) {
    this.elHP = document.getElementById(`health-${name}`);
    this.elProgressbar = document.getElementById(`progressbar-${name}`);
  }
}

class Pokemon extends Selectors {
  constructor({ name, hp, type, selectors }) {
    super(selectors);

    this.name = name;
    this.hp = {
      current: hp,
      total: hp,
    };
    this.type = type;

    this.renderHP();
  }

  renderHPLife = () => {
    const { elHP, hp: { current, total } } = this;
    elHP.innerText = `${current} / ${total}`;
  };

  renderProgressbarHP = () => {
    const { elProgressbar, hp: { current, total } } = this;
    const percent = (current / total) * 100;

    elProgressbar.style.width = `${percent}%`;
    elProgressbar.classList.remove('low', 'critical');

    if (percent < 20) {
      elProgressbar.classList.add('critical');
    } else if (percent < 60) {
      elProgressbar.classList.add('low');
    }
  };

  renderHP = () => {
    this.renderHPLife();
    this.renderProgressbarHP();
  };

  changeHP = (count, cb) => {
    const actualDamage = Math.min(count, this.hp.current);
    this.hp.current -= actualDamage;

    if (this.hp.current <= 0) {
      this.hp.current = 0;
    }

    this.renderHP();
    cb && cb(actualDamage);
  };
}

export default Pokemon;