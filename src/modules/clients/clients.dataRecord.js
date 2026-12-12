import DataRecord from '@/core/DataRecord';

export default class ClientDataRecord extends DataRecord {
    get isActive() {
        return this.is_active ? 'Sí' : 'No';
    }
}
