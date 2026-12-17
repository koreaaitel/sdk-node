import { z } from 'zod';
import { APIResource } from '../resource.js';
function segment(value: string) {
  if (!/^[A-Za-z0-9_.:-]{1,128}$/.test(value) || value === '.' || value === '..')
    throw new TypeError('invalid voice resource key');
  return value;
}
const VoiceQueueSchema = z
  .object({
    queueId: z.string(),
    friendlyName: z.string(),
    number: z.string(),
    maxSize: z.number().int(),
    maxWaitSeconds: z.number().int(),
    currentSize: z.number().int(),
    averageWaitTime: z.number().int(),
    agentIds: z.array(z.string()),
  })
  .passthrough();
export type VoiceQueue = z.infer<typeof VoiceQueueSchema>;
const QueueListSchema = z
  .object({ queues: z.array(VoiceQueueSchema), next: z.string().nullable() })
  .passthrough();
export type QueueList = z.infer<typeof QueueListSchema>;
const QueueMemberSchema = z
  .object({
    entryId: z.string(),
    callId: z.string(),
    state: z.string(),
    position: z.number().int(),
    waitTime: z.number().int(),
  })
  .passthrough();
export type QueueMember = z.infer<typeof QueueMemberSchema>;
const QueueMembersSchema = z.object({ members: z.array(QueueMemberSchema) }).passthrough();
export type QueueMembers = z.infer<typeof QueueMembersSchema>;
const QueueMoveSchema = z
  .object({ entryId: z.string(), callId: z.string(), status: z.string() })
  .passthrough();
export type QueueMove = z.infer<typeof QueueMoveSchema>;
const QueueDeletionSchema = z.object({ queueId: z.string(), deleted: z.boolean() }).passthrough();
export type QueueDeletion = z.infer<typeof QueueDeletionSchema>;
const QueueAgentSchema = z
  .object({ state: z.string(), version: z.number().int(), expiresAt: z.string() })
  .passthrough();
export type QueueAgent = z.infer<typeof QueueAgentSchema>;
const ConferenceSchema = z
  .object({
    conferenceId: z.string(),
    callId: z.string(),
    status: z.string(),
    participantCount: z.number().int(),
    friendlyName: z.string().optional(),
  })
  .passthrough();
export type Conference = z.infer<typeof ConferenceSchema>;
const ConferenceListSchema = z
  .object({ conferences: z.array(ConferenceSchema), next: z.string().nullable() })
  .passthrough();
export type ConferenceList = z.infer<typeof ConferenceListSchema>;
const ParticipantSchema = z
  .object({
    participantId: z.string(),
    callId: z.string(),
    label: z.string(),
    muted: z.boolean(),
    hold: z.boolean(),
    endConferenceOnExit: z.boolean(),
  })
  .passthrough();
export type Participant = z.infer<typeof ParticipantSchema>;
const ParticipantsSchema = z.object({ participants: z.array(ParticipantSchema) }).passthrough();
export type Participants = z.infer<typeof ParticipantsSchema>;
const PromotionSchema = z
  .object({ conferenceId: z.string(), operationId: z.string() })
  .passthrough();
export type Promotion = z.infer<typeof PromotionSchema>;
const InvitationSchema = z
  .object({
    conferenceId: z.string(),
    operationId: z.string(),
    participantId: z.string(),
    callId: z.string(),
  })
  .passthrough();
export type Invitation = z.infer<typeof InvitationSchema>;
const OperationSchema = z
  .object({
    conferenceId: z.string(),
    operationId: z.string(),
    status: z.string(),
    type: z.string(),
    callId: z.string().optional(),
    participantId: z.string().optional(),
  })
  .passthrough();
export type Operation = z.infer<typeof OperationSchema>;
const VoiceStatusSchema = z.object({ status: z.string() }).passthrough();
export type VoiceStatus = z.infer<typeof VoiceStatusSchema>;
export class Queues extends APIResource {
  async list(params: { before?: string } = {}): Promise<QueueList> {
    return this._client._get(`${this._basePath}/queues`, {
      castTo: QueueListSchema,
      query: params,
    });
  }
  async get(queueId: string): Promise<VoiceQueue> {
    return this._client._get(`${this._basePath}/queues/${segment(queueId)}`, {
      castTo: VoiceQueueSchema,
    });
  }
  async create(params: {
    number: string;
    friendlyName: string;
    maxSize?: number;
    maxWaitSeconds?: number;
    agentIds?: string[];
  }): Promise<VoiceQueue> {
    return this._client._post(`${this._basePath}/queues`, {
      castTo: VoiceQueueSchema,
      body: params,
      maxRetries: 0,
    });
  }
  async update(
    queueId: string,
    params: { maxSize?: number; maxWaitSeconds?: number; agentIds?: string[] },
  ): Promise<VoiceQueue> {
    return this._client._patch(`${this._basePath}/queues/${segment(queueId)}`, {
      castTo: VoiceQueueSchema,
      body: params,
      maxRetries: 0,
    });
  }
  async delete(queueId: string): Promise<QueueDeletion> {
    return this._client._deleteWithResponse(`${this._basePath}/queues/${segment(queueId)}`, {
      castTo: QueueDeletionSchema,
      maxRetries: 0,
    });
  }
  async members(queueId: string): Promise<QueueMembers> {
    return this._client._get(`${this._basePath}/queues/${segment(queueId)}/members`, {
      castTo: QueueMembersSchema,
    });
  }
  async member(queueId: string, memberKey: string): Promise<QueueMember> {
    return this._client._get(
      `${this._basePath}/queues/${segment(queueId)}/members/${segment(memberKey)}`,
      { castTo: QueueMemberSchema },
    );
  }
  async move(
    queueId: string,
    memberKey: string,
    params: { url: string; method?: 'GET' | 'POST' },
    options: { idempotencyKey: string },
  ): Promise<QueueMove> {
    return this._client._post(
      `${this._basePath}/queues/${segment(queueId)}/members/${segment(memberKey)}`,
      {
        castTo: QueueMoveSchema,
        body: params,
        extraHeaders: { 'Idempotency-Key': segment(options.idempotencyKey) },
      },
    );
  }
  async availability(agentId: string): Promise<QueueAgent> {
    return this._client._get(`${this._basePath}/queue-agents/${segment(agentId)}/availability`, {
      castTo: QueueAgentSchema,
    });
  }
  async setAvailability(
    agentId: string,
    params: { state: 'ready' | 'away' | 'wrap-up'; version: number },
  ): Promise<QueueAgent> {
    return this._client._put(`${this._basePath}/queue-agents/${segment(agentId)}/availability`, {
      castTo: QueueAgentSchema,
      body: params,
      maxRetries: 0,
    });
  }
}
export class Conferences extends APIResource {
  async list(params: { before?: string; status?: string } = {}): Promise<ConferenceList> {
    return this._client._get(`${this._basePath}/conferences`, {
      castTo: ConferenceListSchema,
      query: params,
    });
  }
  async get(conferenceId: string): Promise<Conference> {
    return this._client._get(`${this._basePath}/conferences/${segment(conferenceId)}`, {
      castTo: ConferenceSchema,
    });
  }
  async promote(
    callId: string,
    params: {
      recordingConsent: true;
      statusCallback?: string;
      statusCallbackMethod?: 'GET' | 'POST';
      statusCallbackEvent?: string;
    },
    options: { idempotencyKey: string },
  ): Promise<Promotion> {
    return this._client._post(`${this._basePath}/calls/${segment(callId)}/actions/conference`, {
      castTo: PromotionSchema,
      body: { ...params, callerEndConferenceOnExit: true, agentEndConferenceOnExit: true },
      extraHeaders: { 'Idempotency-Key': segment(options.idempotencyKey) },
    });
  }
  async participants(conferenceId: string): Promise<Participants> {
    return this._client._get(
      `${this._basePath}/conferences/${segment(conferenceId)}/participants`,
      { castTo: ParticipantsSchema },
    );
  }
  async participant(conferenceId: string, participantKey: string): Promise<Participant> {
    return this._client._get(
      `${this._basePath}/conferences/${segment(conferenceId)}/participants/${segment(participantKey)}`,
      { castTo: ParticipantSchema },
    );
  }
  async invite(
    conferenceId: string,
    params: {
      agentId?: string;
      to?: string;
      from?: string;
      label?: string;
      endConferenceOnExit?: boolean;
    },
    options: { idempotencyKey: string },
  ): Promise<Invitation> {
    if (
      !(
        (params.agentId && params.to === undefined && params.from === undefined) ||
        (params.agentId === undefined && params.to && params.from)
      )
    )
      throw new TypeError('Specify agentId or both to and from');
    return this._client._post(
      `${this._basePath}/conferences/${segment(conferenceId)}/participants`,
      {
        castTo: InvitationSchema,
        body: params,
        extraHeaders: { 'Idempotency-Key': segment(options.idempotencyKey) },
      },
    );
  }
  async updateParticipant(
    conferenceId: string,
    participantKey: string,
    params: { muted?: boolean; hold?: boolean; endConferenceOnExit?: boolean },
  ): Promise<Participant> {
    return this._client._patch(
      `${this._basePath}/conferences/${segment(conferenceId)}/participants/${segment(participantKey)}`,
      { castTo: ParticipantSchema, body: params, maxRetries: 0 },
    );
  }
  async removeParticipant(conferenceId: string, participantKey: string): Promise<VoiceStatus> {
    return this._client._deleteWithResponse(
      `${this._basePath}/conferences/${segment(conferenceId)}/participants/${segment(participantKey)}`,
      { castTo: VoiceStatusSchema, maxRetries: 0 },
    );
  }
  async complete(conferenceId: string): Promise<VoiceStatus> {
    return this._client._patch(`${this._basePath}/conferences/${segment(conferenceId)}`, {
      castTo: VoiceStatusSchema,
      body: { status: 'completed' },
      maxRetries: 0,
    });
  }
  async operation(operationId: string): Promise<Operation> {
    return this._client._get(`${this._basePath}/operations/${segment(operationId)}`, {
      castTo: OperationSchema,
    });
  }
  async cancel(operationId: string): Promise<VoiceStatus> {
    return this._client._post(
      `${this._basePath}/operations/${segment(operationId)}/actions/cancel`,
      { castTo: VoiceStatusSchema, maxRetries: 0 },
    );
  }
}
