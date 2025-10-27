export class TodoBuilder {
  constructor() {
    this.reset();
  }

  reset() {
    this.data = {
      title: "",
      doneStatus: false,
      description: ""
    };
    return this;
  }

  addTitle(title = "Съешь ещё этих мягких французских булок") {
    this.data.title = title;
    return this;
  }

  addDoneStatus(doneStatus = false) {
    this.data.doneStatus = doneStatus;
    return this;
  }

  addDescription(description = "Съешь ещё этих мягких французских булок, да выпей же чаю") {
    this.data.description = description;
    return this;
  }

  withTooLongTitle() {
    this.data.title = "Съешь ещё этих мягких французских булок, да выпей же чаю!";
    return this;
  }

  withTooLongDescription() {
    this.data.description = "Съешь ещё этих мягких французских булок, да выпей же чаю".repeat(5);
    return this;
  }

  withMaxLengthContent() {
    this.data.title = "Съешь ещё этих мягких французских булок, да выпей ";
    this.data.description = "Съешь ещё этих мягких французских булок, да выпей же чаюСъешь ещё этих мягких французских булок, да выпей же чаюСъешь ещё этих мягких французских булок, да выпей же чаюСъешь ещё этих мягких французски";
    return this;
  }

  withVeryLongDescription() {
    this.data.description = "Съешь ещё этих мягких французских булок, да выпей же чаю".repeat(120);
    return this;
  }

  generate() {
    const result = { ...this.data };
    this.reset();
    return result;
  }
}