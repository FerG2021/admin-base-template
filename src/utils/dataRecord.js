export function applyDataRecord(item, DataRecordClass) {
    if (!item || typeof DataRecordClass !== 'function') {
        return item;
    }

    return new DataRecordClass(item);
}

export function applyDataRecordList(items = [], DataRecordClass) {
    if (!Array.isArray(items) || typeof DataRecordClass !== 'function') {
        return items;
    }

    return items.map((item) => new DataRecordClass(item));
}
