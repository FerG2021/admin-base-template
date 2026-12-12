export default class DataRecord {
    constructor(data = {}) {
        Object.assign(this, data);
    }

    static from(data) {
        if (!data) {
            return null;
        }
        return data instanceof this ? data : new this(data);
    }

    static fromList(items = []) {
        if (!Array.isArray(items)) {
            return [];
        }
        return items.map((item) => this.from(item));
    }
}
