import {
  Count,
  CountSchema,
  Filter,
  repository,
  Where,
} from '@loopback/repository';
  import {
  del,
  get,
  getModelSchemaRef,
  getWhereSchemaFor,
  param,
  patch,
  post,
  requestBody,
} from '@loopback/rest';
import {
Suscription,
SuscriptionService,
Service,
} from '../models';
import {SuscriptionRepository} from '../repositories';

export class SuscriptionServiceController {
  constructor(
    @repository(SuscriptionRepository) protected suscriptionRepository: SuscriptionRepository,
  ) { }

  @get('/suscriptions/{id}/services', {
    responses: {
      '200': {
        description: 'Array of Suscription has many Service through SuscriptionService',
        content: {
          'application/json': {
            schema: {type: 'array', items: getModelSchemaRef(Service)},
          },
        },
      },
    },
  })
  async find(
    @param.path.number('id') id: number,
    @param.query.object('filter') filter?: Filter<Service>,
  ): Promise<Service[]> {
    return this.suscriptionRepository.services(id).find(filter);
  }

  @post('/suscriptions/{id}/services', {
    responses: {
      '200': {
        description: 'create a Service model instance',
        content: {'application/json': {schema: getModelSchemaRef(Service)}},
      },
    },
  })
  async create(
    @param.path.number('id') id: typeof Suscription.prototype.id,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Service, {
            title: 'NewServiceInSuscription',
            exclude: ['id'],
          }),
        },
      },
    }) service: Omit<Service, 'id'>,
  ): Promise<Service> {
    return this.suscriptionRepository.services(id).create(service);
  }

  @patch('/suscriptions/{id}/services', {
    responses: {
      '200': {
        description: 'Suscription.Service PATCH success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async patch(
    @param.path.number('id') id: number,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Service, {partial: true}),
        },
      },
    })
    service: Partial<Service>,
    @param.query.object('where', getWhereSchemaFor(Service)) where?: Where<Service>,
  ): Promise<Count> {
    return this.suscriptionRepository.services(id).patch(service, where);
  }

  @del('/suscriptions/{id}/services', {
    responses: {
      '200': {
        description: 'Suscription.Service DELETE success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async delete(
    @param.path.number('id') id: number,
    @param.query.object('where', getWhereSchemaFor(Service)) where?: Where<Service>,
  ): Promise<Count> {
    return this.suscriptionRepository.services(id).delete(where);
  }
}
