import {Entity, model, property} from '@loopback/repository';

@model()
export class SuscriptionService extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'number',
  })
  suscriptionId?: number;

  @property({
    type: 'number',
  })
  serviceId?: number;

  constructor(data?: Partial<SuscriptionService>) {
    super(data);
  }
}

export interface SuscriptionServiceRelations {
  // describe navigational properties here
}

export type SuscriptionServiceWithRelations = SuscriptionService & SuscriptionServiceRelations;
