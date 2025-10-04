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
Service,
SuscriptionService,
Suscription,
} from '../models';
import {ServiceRepository} from '../repositories';

export class ServiceSuscriptionController {
  constructor(
    @repository(ServiceRepository) protected serviceRepository: ServiceRepository,
  ) { }

  @get('/services/{id}/suscriptions', {
    responses: {
      '200': {
        description: 'Array of Service has many Suscription through SuscriptionService',
        content: {
          'application/json': {
            schema: {type: 'array', items: getModelSchemaRef(Suscription)},
          },
        },
      },
    },
  })
  async find(
    @param.path.number('id') id: number,
    @param.query.object('filter') filter?: Filter<Suscription>,
  ): Promise<Suscription[]> {
    return this.serviceRepository.suscriptions(id).find(filter);
  }

  @post('/services/{id}/suscriptions', {
    responses: {
      '200': {
        description: 'create a Suscription model instance',
        content: {'application/json': {schema: getModelSchemaRef(Suscription)}},
      },
    },
  })
  async create(
    @param.path.number('id') id: typeof Service.prototype.id,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Suscription, {
            title: 'NewSuscriptionInService',
            exclude: ['id'],
          }),
        },
      },
    }) suscription: Omit<Suscription, 'id'>,
  ): Promise<Suscription> {
    return this.serviceRepository.suscriptions(id).create(suscription);
  }

  @patch('/services/{id}/suscriptions', {
    responses: {
      '200': {
        description: 'Service.Suscription PATCH success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async patch(
    @param.path.number('id') id: number,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Suscription, {partial: true}),
        },
      },
    })
    suscription: Partial<Suscription>,
    @param.query.object('where', getWhereSchemaFor(Suscription)) where?: Where<Suscription>,
  ): Promise<Count> {
    return this.serviceRepository.suscriptions(id).patch(suscription, where);
  }

  @del('/services/{id}/suscriptions', {
    responses: {
      '200': {
        description: 'Service.Suscription DELETE success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async delete(
    @param.path.number('id') id: number,
    @param.query.object('where', getWhereSchemaFor(Suscription)) where?: Where<Suscription>,
  ): Promise<Count> {
    return this.serviceRepository.suscriptions(id).delete(where);
  }
}
