/** Generated from https://api.widar.com/openapi.json. Do not edit. */

import { Resource, type Params, type RequestOptions } from "./core.js";

/** The `access_requests` operations. */
export class AccessRequests extends Resource {
  /** Ask for trust page documents: `POST /v1/access_requests`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("access_requests.create", [], params, options);
  }
  /** Deny an access request: `POST /v1/access_requests/{access_request_id}/deny`, `params` in the body. */
  deny(accessRequestId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("access_requests.deny", [accessRequestId], params, options);
  }
  /** Get an access request: `GET /v1/access_requests/{access_request_id}`, `params` in the query. */
  get(accessRequestId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("access_requests.get", [accessRequestId], params, options);
  }
  /** Grant an access request: `POST /v1/access_requests/{access_request_id}/grant`, `params` in the body. */
  grant(accessRequestId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("access_requests.grant", [accessRequestId], params, options);
  }
  /** List access requests: `GET /v1/access_requests`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("access_requests.list", [], params, options);
  }
  /** Request trust page documents: `POST /v1/public/trust_pages/{slug}/access_requests`, `params` in the body. */
  request(slug: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("access_requests.request", [slug], params, options);
  }
  /** Revoke a grant: `POST /v1/access_requests/{access_request_id}/revoke`, `params` in the body. */
  revoke(accessRequestId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("access_requests.revoke", [accessRequestId], params, options);
  }
}

/** The `accreditations` operations. */
export class Accreditations extends Resource {
  /** Apply for accreditation: `POST /v1/accreditations`, `params` in the body. */
  apply(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("accreditations.apply", [], params, options);
  }
  /** Get an accreditation: `GET /v1/accreditations/{accreditation_id}`, `params` in the query. */
  get(accreditationId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("accreditations.get", [accreditationId], params, options);
  }
  /** List accreditations: `GET /v1/accreditations`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("accreditations.list", [], params, options);
  }
  /** Renew an accreditation: `POST /v1/accreditations/{accreditation_id}/renew`, `params` in the body. */
  renew(accreditationId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("accreditations.renew", [accreditationId], params, options);
  }
  /** Answer staff: `POST /v1/accreditations/{accreditation_id}/messages`, `params` in the body. */
  reply(accreditationId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("accreditations.reply", [accreditationId], params, options);
  }
  /** Read the fact-checker limits: `GET /v1/accreditations/usage`, `params` in the query. */
  usage(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("accreditations.usage", [], params, options);
  }
}

/** The `addons` operations. */
export class Addons extends Resource {
  /** List the add-ons: `GET /v1/billing/addons`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("addons.list", [], params, options);
  }
}

/** The `agent_payments` operations. */
export class AgentPayments extends Resource {
  /** Pay with a shared payment token: `POST /v1/agent_payments`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("agent_payments.create", [], params, options);
  }
  /** Get an agent payment: `GET /v1/agent_payments/{agent_payment_id}`, `params` in the query. */
  get(agentPaymentId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("agent_payments.get", [agentPaymentId], params, options);
  }
  /** List agent payments: `GET /v1/agent_payments`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("agent_payments.list", [], params, options);
  }
}

/** The `agent_prompts` operations. */
export class AgentPrompts extends Resource {
  /** Read an agent prompt: `GET /v1/agent_prompts/{name}`, `params` in the query. */
  get(name: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("agent_prompts.get", [name], params, options);
  }
  /** List the agent prompts: `GET /v1/agent_prompts`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("agent_prompts.list", [], params, options);
  }
}

/** The `alert_rules` operations. */
export class AlertRules extends Resource {
  /** Add an alert rule: `POST /v1/alert_rules`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("alert_rules.create", [], params, options);
  }
  /** Delete an alert rule: `DELETE /v1/alert_rules/{alert_rule_id}`, `params` in the query. */
  delete(alertRuleId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("alert_rules.delete", [alertRuleId], params, options);
  }
  /** List the alert rules: `GET /v1/alert_rules`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("alert_rules.list", [], params, options);
  }
  /** Preview an alert's email: `GET /v1/alert_rules/{alert_rule_id}/preview`, `params` in the query. */
  preview(alertRuleId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("alert_rules.preview", [alertRuleId], params, options);
  }
  /** Change an alert rule: `PATCH /v1/alert_rules/{alert_rule_id}`, `params` in the body. */
  update(alertRuleId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("alert_rules.update", [alertRuleId], params, options);
  }
}

/** The `api_logs` operations. */
export class ApiLogs extends Resource {
  /** Read an API request: `GET /v1/request_logs/{request_id}`, `params` in the query. */
  get(requestId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("api_logs.get", [requestId], params, options);
  }
  /** List API requests: `GET /v1/request_logs`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("api_logs.list", [], params, options);
  }
}

/** The `assistant_actions` operations. */
export class AssistantActions extends Resource {
  /** Confirm a proposed action: `POST /v1/assistant/actions/{action_id}/confirm`, `params` in the body. */
  confirm(actionId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("assistant_actions.confirm", [actionId], params, options);
  }
  /** Reject a proposed action: `POST /v1/assistant/actions/{action_id}/reject`, `params` in the body. */
  reject(actionId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("assistant_actions.reject", [actionId], params, options);
  }
}

/** The `attestation_measurements` operations. */
export class AttestationMeasurements extends Resource {
  /** Register platform software for Level 2: `POST /v1/systems/{system_id}/attestation_measurements`, `params` in the body. */
  create(systemId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("attestation_measurements.create", [systemId], params, options);
  }
  /** Remove platform software for Level 2: `DELETE /v1/systems/{system_id}/attestation_measurements/{measurement_id}`, `params` in the query. */
  delete(systemId: string, measurementId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("attestation_measurements.delete", [systemId, measurementId], params, options);
  }
  /** List platform software for Level 2: `GET /v1/systems/{system_id}/attestation_measurements`, `params` in the query. */
  list(systemId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("attestation_measurements.list", [systemId], params, options);
  }
}

/** The `attestations` operations. */
export class Attestations extends Resource {
  /** Send Level 2 proof ahead: `POST /v1/certificates/attestations`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("attestations.create", [], params, options);
  }
}

/** The `badge` operations. */
export class Badge extends Resource {
  /** Read the badge: `GET /v1/badge`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("badge.get", [], params, options);
  }
  /** Read a badge's live state: `GET /v1/public/badges/{badge_id}`, `params` in the query. */
  status(badgeId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("badge.status", [badgeId], params, options);
  }
  /** Change the badge: `PATCH /v1/badge`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("badge.update", [], params, options);
  }
}

/** The `billing` operations. */
export class Billing extends Resource {
  /** Read billing and plan: `GET /v1/billing`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("billing.get", [], params, options);
  }
}

/** The `billing_activity` operations. */
export class BillingActivity extends Resource {
  /** List changes to billing: `GET /v1/billing/activity`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("billing_activity.list", [], params, options);
  }
}

/** The `certificate_log` operations. */
export class CertificateLog extends Resource {
  /** Prove the log only grew: `GET /v1/public/certificate_log/proofs/consistency`, `params` in the query. */
  consistencyProof(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("certificate_log.consistency_proof", [], params, options);
  }
  /** Get a log entry: `GET /v1/public/certificate_log/entries/{index}`, `params` in the query. */
  get(index: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("certificate_log.get", [index], params, options);
  }
  /** Read the signed tree head: `GET /v1/public/certificate_log/head`, `params` in the query. */
  head(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("certificate_log.head", [], params, options);
  }
  /** Prove an entry is in the log: `GET /v1/public/certificate_log/proofs/inclusion`, `params` in the query. */
  inclusionProof(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("certificate_log.inclusion_proof", [], params, options);
  }
  /** Search the certificate log: `GET /v1/public/certificate_log/entries`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("certificate_log.list", [], params, options);
  }
}

/** The `certificates` operations. */
export class Certificates extends Resource {
  /** Get an attestation nonce: `POST /v1/certificates/attestation_nonce`, `params` in the body. */
  attestationNonce(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("certificates.attestation_nonce", [], params, options);
  }
  /** Request a certificate: `POST /v1/certificates`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("certificates.create", [], params, options);
  }
  /** Download a certificate: `GET /v1/certificates/{certificate_id}/chain`, `params` in the query. */
  download(certificateId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("certificates.download", [certificateId], params, options);
  }
  /** Get a certificate: `GET /v1/certificates/{certificate_id}`, `params` in the query. */
  get(certificateId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("certificates.get", [certificateId], params, options);
  }
  /** List certificates: `GET /v1/certificates`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("certificates.list", [], params, options);
  }
  /** Renew a certificate: `POST /v1/certificates/{certificate_id}/renew`, `params` in the body. */
  renew(certificateId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("certificates.renew", [certificateId], params, options);
  }
  /** Revoke a certificate: `POST /v1/certificates/{certificate_id}/revoke`, `params` in the body. */
  revoke(certificateId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("certificates.revoke", [certificateId], params, options);
  }
}

/** The `checkout_sessions` operations. */
export class CheckoutSessions extends Resource {
  /** Start a checkout: `POST /v1/checkout_sessions`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("checkout_sessions.create", [], params, options);
  }
}

/** The `classifications` operations. */
export class Classifications extends Resource {
  /** Classify a text: `POST /v1/classifications`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("classifications.create", [], params, options);
  }
}

/** The `compliance` operations. */
export class Compliance extends Resource {
  /** Export the checks: `GET /v1/compliance/export`, `params` in the query. */
  export(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("compliance.export", [], params, options);
  }
  /** Read the compliance center: `GET /v1/compliance`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("compliance.get", [], params, options);
  }
}

/** The `compliance_alerts` operations. */
export class ComplianceAlerts extends Resource {
  /** Acknowledge an alert: `POST /v1/compliance/alerts/{compliance_alert_id}/acknowledge`, `params` in the body. */
  acknowledge(complianceAlertId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("compliance_alerts.acknowledge", [complianceAlertId], params, options);
  }
  /** List compliance alerts: `GET /v1/compliance/alerts`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("compliance_alerts.list", [], params, options);
  }
}

/** The `compliance_checks` operations. */
export class ComplianceChecks extends Resource {
  /** Get a compliance check: `GET /v1/compliance/checks/{compliance_check_id}`, `params` in the query. */
  get(complianceCheckId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("compliance_checks.get", [complianceCheckId], params, options);
  }
  /** List compliance checks: `GET /v1/compliance/checks`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("compliance_checks.list", [], params, options);
  }
  /** Run a compliance check: `POST /v1/compliance/checks/{compliance_check_id}/run`, `params` in the body. */
  run(complianceCheckId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("compliance_checks.run", [complianceCheckId], params, options);
  }
  /** Change a compliance check: `PATCH /v1/compliance/checks/{compliance_check_id}`, `params` in the body. */
  update(complianceCheckId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("compliance_checks.update", [complianceCheckId], params, options);
  }
}

/** The `compliance_packs` operations. */
export class CompliancePacks extends Resource {
  /** List compliance packs: `GET /v1/compliance/packs`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("compliance_packs.list", [], params, options);
  }
  /** Add or cancel the compliance pack: `PATCH /v1/compliance/packs/{system_id}`, `params` in the body. */
  update(systemId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("compliance_packs.update", [systemId], params, options);
  }
}

/** The `compliance_tasks` operations. */
export class ComplianceTasks extends Resource {
  /** Close a compliance task: `POST /v1/compliance/tasks/{compliance_task_id}/close`, `params` in the body. */
  close(complianceTaskId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("compliance_tasks.close", [complianceTaskId], params, options);
  }
  /** List compliance tasks: `GET /v1/compliance/tasks`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("compliance_tasks.list", [], params, options);
  }
  /** Change a compliance task: `PATCH /v1/compliance/tasks/{compliance_task_id}`, `params` in the body. */
  update(complianceTaskId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("compliance_tasks.update", [complianceTaskId], params, options);
  }
}

/** The `connections` operations. */
export class Connections extends Resource {
  /** Disconnect Slack or Teams: `DELETE /v1/connections/{connection_id}`, `params` in the query. */
  disconnect(connectionId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("connections.disconnect", [connectionId], params, options);
  }
  /** List the alert connections: `GET /v1/connections`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("connections.list", [], params, options);
  }
}

/** The `conversations` operations. */
export class Conversations extends Resource {
  /** Ask the assistant: `POST /v1/assistant/messages`, `params` in the body. */
  ask(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("conversations.ask", [], params, options);
  }
  /** Delete a conversation: `DELETE /v1/assistant/conversations/{conversation_id}`, `params` in the query. */
  delete(conversationId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("conversations.delete", [conversationId], params, options);
  }
  /** Read a conversation: `GET /v1/assistant/conversations/{conversation_id}`, `params` in the query. */
  get(conversationId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("conversations.get", [conversationId], params, options);
  }
  /** List your conversations: `GET /v1/assistant/conversations`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("conversations.list", [], params, options);
  }
  /** Keep a conversation: `PUT /v1/assistant/conversations/{conversation_id}`, `params` in the body. */
  save(conversationId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("conversations.save", [conversationId], params, options);
  }
}

/** The `credit` operations. */
export class Credit extends Resource {
  /** Buy credit: `POST /v1/credit`, `params` in the body. */
  buy(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("credit.buy", [], params, options);
  }
}

/** The `detection_membership` operations. */
export class DetectionMembership extends Resource {
  /** Read the detection membership: `GET /v1/detection_membership`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("detection_membership.get", [], params, options);
  }
  /** Join shared detection: `POST /v1/detection_membership/join`, `params` in the body. */
  join(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("detection_membership.join", [], params, options);
  }
  /** Leave shared detection: `POST /v1/detection_membership/leave`, `params` in the body. */
  leave(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("detection_membership.leave", [], params, options);
  }
  /** Change the detection membership: `PATCH /v1/detection_membership`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("detection_membership.update", [], params, options);
  }
}

/** The `detection_settings` operations. */
export class DetectionSettings extends Resource {
  /** Read the detection settings: `GET /v1/settings/detection`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("detection_settings.get", [], params, options);
  }
}

/** The `disclosure_kits` operations. */
export class DisclosureKits extends Resource {
  /** Download the label assets: `GET /v1/systems/{system_id}/disclosure_kit/assets`, `params` in the query. */
  assets(systemId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("disclosure_kits.assets", [systemId], params, options);
  }
  /** Read a disclosure kit: `GET /v1/systems/{system}/disclosure_kit`, `params` in the query. */
  get(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("disclosure_kits.get", [system], params, options);
  }
  /** Change a disclosure kit: `PATCH /v1/systems/{system}/disclosure_kit`, `params` in the body. */
  update(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("disclosure_kits.update", [system], params, options);
  }
}

/** The `disclosure_labels` operations. */
export class DisclosureLabels extends Resource {
  /** List the disclosure labels: `GET /v1/public/disclosure/labels`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("disclosure_labels.list", [], params, options);
  }
}

/** The `domains` operations. */
export class Domains extends Resource {
  /** Add a domain: `POST /v1/domains`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("domains.create", [], params, options);
  }
  /** Remove a domain: `DELETE /v1/domains/{domain_id}`, `params` in the query. */
  delete(domainId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("domains.delete", [domainId], params, options);
  }
  /** Get a domain: `GET /v1/domains/{domain_id}`, `params` in the query. */
  get(domainId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("domains.get", [domainId], params, options);
  }
  /** List domains: `GET /v1/domains`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("domains.list", [], params, options);
  }
  /** Validate a domain now: `POST /v1/domains/{domain_id}/validate`, `params` in the body. */
  validate(domainId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("domains.validate", [domainId], params, options);
  }
}

/** The `downloads` operations. */
export class Downloads extends Resource {
  /** List downloads: `GET /v1/downloads`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("downloads.list", [], params, options);
  }
}

/** The `enrolment_tokens` operations. */
export class EnrolmentTokens extends Resource {
  /** Create an enrolment token: `POST /v1/systems/{system}/enrolment_tokens`, `params` in the body. */
  create(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("enrolment_tokens.create", [system], params, options);
  }
  /** List ACME and EST credentials: `GET /v1/enrolment_tokens`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("enrolment_tokens.list", [], params, options);
  }
  /** Revoke an ACME or EST credential: `POST /v1/enrolment_tokens/{enrolment_token_id}/revoke`, `params` in the body. */
  revoke(enrolmentTokenId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("enrolment_tokens.revoke", [enrolmentTokenId], params, options);
  }
}

/** The `event_types` operations. */
export class EventTypes extends Resource {
  /** List event types: `GET /v1/event_types`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("event_types.list", [], params, options);
  }
}

/** The `events` operations. */
export class Events extends Resource {
  /** Read an event: `GET /v1/events/{event_id}`, `params` in the query. */
  get(eventId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("events.get", [eventId], params, options);
  }
  /** List events: `GET /v1/events`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("events.list", [], params, options);
  }
  /** Follow the live events: `GET /v1/realtime`, `params` in the query. */
  stream(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("events.stream", [], params, options);
  }
}

/** The `evidence_packs` operations. */
export class EvidencePacks extends Resource {
  /** Compare two evidence packs: `GET /v1/evidence_packs/{evidence_pack_id}/compare`, `params` in the query. */
  compare(evidencePackId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_packs.compare", [evidencePackId], params, options);
  }
  /** Compare two versions: `GET /v1/systems/{system_id}/evidence_packs/compare`, `params` in the query. */
  compareVersions(systemId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_packs.compare_versions", [systemId], params, options);
  }
  /** Download an evidence pack: `GET /v1/evidence_packs/{evidence_pack_id}/download`, `params` in the query. */
  download(evidencePackId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_packs.download", [evidencePackId], params, options);
  }
  /** Generate an evidence pack: `POST /v1/systems/{system}/evidence_packs/generate`, `params` in the body. */
  generate(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_packs.generate", [system], params, options);
  }
  /** Get an evidence pack: `GET /v1/evidence_packs/{evidence_pack_id}`, `params` in the query. */
  get(evidencePackId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_packs.get", [evidencePackId], params, options);
  }
  /** List evidence packs: `GET /v1/evidence_packs`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_packs.list", [], params, options);
  }
  /** List a system's evidence pack versions: `GET /v1/systems/{system}/evidence_packs`, `params` in the query. */
  listVersions(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_packs.list_versions", [system], params, options);
  }
  /** Share an evidence pack: `POST /v1/evidence_packs/{evidence_pack_id}/share`, `params` in the body. */
  share(evidencePackId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_packs.share", [evidencePackId], params, options);
  }
}

/** The `evidence_record` operations. */
export class EvidenceRecord extends Resource {
  /** Download the basic evidence record: `GET /v1/systems/{system}/evidence_record/download`, `params` in the query. */
  download(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_record.download", [system], params, options);
  }
  /** Read the basic evidence record: `GET /v1/systems/{system}/evidence_record`, `params` in the query. */
  get(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_record.get", [system], params, options);
  }
  /** Share the basic evidence record: `POST /v1/systems/{system}/evidence_record/share`, `params` in the body. */
  share(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_record.share", [system], params, options);
  }
}

/** The `evidence_shares` operations. */
export class EvidenceShares extends Resource {
  /** List shares: `GET /v1/evidence_packs/{evidence_pack_id}/shares`, `params` in the query. */
  list(evidencePackId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_shares.list", [evidencePackId], params, options);
  }
  /** Download a shared evidence export: `GET /v1/public/shares/{token}`, `params` in the query. */
  open(token: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_shares.open", [token], params, options);
  }
  /** Revoke a share: `POST /v1/evidence_packs/{evidence_pack_id}/shares/{share_id}/revoke`, `params` in the body. */
  revoke(evidencePackId: string, shareId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_shares.revoke", [evidencePackId, shareId], params, options);
  }
  /** Read a shared evidence export: `GET /v1/public/shares/{token}/view`, `params` in the query. */
  view(token: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("evidence_shares.view", [token], params, options);
  }
}

/** The `external_schemes` operations. */
export class ExternalSchemes extends Resource {
  /** List the external schemes: `GET /v1/external_schemes`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("external_schemes.list", [], params, options);
  }
  /** List the schemes widar reads: `GET /v1/public/external_schemes`, `params` in the query. */
  listPublic(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("external_schemes.list_public", [], params, options);
  }
}

/** The `held_items` operations. */
export class HeldItems extends Resource {
  /** List held work: `GET /v1/billing/held_items`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("held_items.list", [], params, options);
  }
}

/** The `hosted_manifests` operations. */
export class HostedManifests extends Resource {
  /** Fetch a hosted manifest: `GET /v1/public/manifests/{public_id}`, `params` in the query. */
  get(publicId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("hosted_manifests.get", [publicId], params, options);
  }
}

/** The `install_manifests` operations. */
export class InstallManifests extends Resource {
  /** Send a sidecar or self-hosted install's finished manifest for recovery: `POST /v1/installs/{install_id}/manifests`, `params` in the body. */
  create(installId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("install_manifests.create", [installId], params, options);
  }
}

/** The `install_signatures` operations. */
export class InstallSignatures extends Resource {
  /** Sign a claim's digest for a sidecar or self-hosted install with its system's certificate: `POST /v1/installs/{install_id}/signatures`, `params` in the body. */
  create(installId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("install_signatures.create", [installId], params, options);
  }
}

/** The `installs` operations. */
export class Installs extends Resource {
  /** Enrol a sidecar or a self-hosted install with an enrolment token: `POST /v1/installs/enrol`, `params` in the body. */
  enrol(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("installs.enrol", [], params, options);
  }
  /** Get an install: `GET /v1/installs/{install_id}`, `params` in the query. */
  get(installId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("installs.get", [installId], params, options);
  }
  /** Fetch an install's watermark keys: `GET /v1/installs/{install_id}/keys`, `params` in the query. */
  keys(installId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("installs.keys", [installId], params, options);
  }
  /** List installs: `GET /v1/installs`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("installs.list", [], params, options);
  }
  /** Send an install's output records: `POST /v1/installs/{install_id}/records`, `params` in the body. */
  records(installId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("installs.records", [installId], params, options);
  }
  /** Register a running install: `POST /v1/installs`, `params` in the body. */
  register(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("installs.register", [], params, options);
  }
  /** Report an install's usage: `POST /v1/installs/{install_id}/reports`, `params` in the body. */
  report(installId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("installs.report", [installId], params, options);
  }
}

/** The `interop_verifications` operations. */
export class InteropVerifications extends Resource {
  /** Check through the interoperable endpoint: `POST /v1/public/interop/verifications`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("interop_verifications.create", [], params, options);
  }
}

/** The `invites` operations. */
export class Invites extends Resource {
  /** List the pending invitations: `GET /v1/invites`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("invites.list", [], params, options);
  }
}

/** The `key_check` operations. */
export class KeyCheck extends Resource {
  /** Check a key: `GET /v1/key_check`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("key_check.get", [], params, options);
  }
}

/** The `keys` operations. */
export class Keys extends Resource {
  /** Create an API key: `POST /v1/keys`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("keys.create", [], params, options);
  }
  /** List API keys: `GET /v1/keys`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("keys.list", [], params, options);
  }
  /** Revoke an API key: `DELETE /v1/keys/{key_id}`, `params` in the query. */
  revoke(keyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("keys.revoke", [keyId], params, options);
  }
  /** Roll an API key: `POST /v1/keys/{key_id}/roll`, `params` in the body. */
  roll(keyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("keys.roll", [keyId], params, options);
  }
  /** Change an API key: `PATCH /v1/keys/{key_id}`, `params` in the body. */
  update(keyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("keys.update", [keyId], params, options);
  }
}

/** The `legal_entity` operations. */
export class LegalEntity extends Resource {
  /** Read the legal entity: `GET /v1/legal_entity`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("legal_entity.get", [], params, options);
  }
  /** Submit the legal entity: `POST /v1/legal_entity/submit`, `params` in the body. */
  submit(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("legal_entity.submit", [], params, options);
  }
  /** Change the legal entity: `PATCH /v1/legal_entity`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("legal_entity.update", [], params, options);
  }
  /** Withdraw the legal entity: `POST /v1/legal_entity/withdraw`, `params` in the body. */
  withdraw(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("legal_entity.withdraw", [], params, options);
  }
}

/** The `legal_entity_messages` operations. */
export class LegalEntityMessages extends Resource {
  /** Reply to staff: `POST /v1/legal_entity/messages`, `params` in the body. */
  reply(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("legal_entity_messages.reply", [], params, options);
  }
}

/** The `licensees` operations. */
export class Licensees extends Resource {
  /** Add a licensee record: `POST /v1/systems/{system_id}/licensees`, `params` in the body. */
  create(systemId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("licensees.create", [systemId], params, options);
  }
  /** List licensee records: `GET /v1/systems/{system_id}/licensees`, `params` in the query. */
  list(systemId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("licensees.list", [systemId], params, options);
  }
}

/** The `manifests` operations. */
export class Manifests extends Resource {
  /** Send a manifest for recovery: `POST /v1/manifests`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("manifests.create", [], params, options);
  }
  /** Download a manifest: `GET /v1/manifests/{manifest_id}/c2pa`, `params` in the query. */
  download(manifestId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("manifests.download", [manifestId], params, options);
  }
  /** Get a manifest: `GET /v1/manifests/{manifest_id}`, `params` in the query. */
  get(manifestId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("manifests.get", [manifestId], params, options);
  }
}

/** The `mark_records` operations. */
export class MarkRecords extends Resource {
  /** Get a mark record: `GET /v1/mark_records/{mark_record_id}`, `params` in the query. */
  get(markRecordId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("mark_records.get", [markRecordId], params, options);
  }
  /** List mark records: `GET /v1/mark_records`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("mark_records.list", [], params, options);
  }
}

/** The `marking` operations. */
export class Marking extends Resource {
  /** Export marking volume: `GET /v1/marking/export`, `params` in the query. */
  export(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("marking.export", [], params, options);
  }
}

/** The `marking_batches` operations. */
export class MarkingBatches extends Resource {
  /** Sign many PDFs: `POST /v1/marking_batches`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("marking_batches.create", [], params, options);
  }
  /** Download a marking batch: `GET /v1/marking_batches/{marking_batch_id}/download`, `params` in the query. */
  download(markingBatchId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("marking_batches.download", [markingBatchId], params, options);
  }
  /** Get a marking batch: `GET /v1/marking_batches/{marking_batch_id}`, `params` in the query. */
  get(markingBatchId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("marking_batches.get", [markingBatchId], params, options);
  }
  /** List batches: `GET /v1/marking_batches`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("marking_batches.list", [], params, options);
  }
}

/** The `marking_failures` operations. */
export class MarkingFailures extends Resource {
  /** Read a marking failure: `GET /v1/marking_failures/{failure_id}`, `params` in the query. */
  get(failureId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("marking_failures.get", [failureId], params, options);
  }
  /** List marking failures: `GET /v1/marking_failures`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("marking_failures.list", [], params, options);
  }
  /** Resolve a marking failure: `POST /v1/marking_failures/{marking_failure_id}/resolve`, `params` in the body. */
  resolve(markingFailureId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("marking_failures.resolve", [markingFailureId], params, options);
  }
}

/** The `marking_stats` operations. */
export class MarkingStats extends Resource {
  /** Read marking statistics: `GET /v1/marking/stats`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("marking_stats.get", [], params, options);
  }
}

/** The `markings` operations. */
export class Markings extends Resource {
  /** Mark a file: `POST /v1/markings`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("markings.create", [], params, options);
  }
}

/** The `mcp_server` operations. */
export class McpServer extends Resource {
  /** Read the MCP server's connection: `GET /v1/mcp_server`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("mcp_server.get", [], params, options);
  }
}

/** The `member_listing` operations. */
export class MemberListing extends Resource {
  /** Read the member listing: `GET /v1/member_listing`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("member_listing.get", [], params, options);
  }
  /** Publish the listing: `POST /v1/member_listing/publish`, `params` in the body. */
  publish(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("member_listing.publish", [], params, options);
  }
  /** Submit the listing: `POST /v1/member_listing/submit`, `params` in the body. */
  submit(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("member_listing.submit", [], params, options);
  }
  /** Unpublish the listing: `POST /v1/member_listing/unpublish`, `params` in the body. */
  unpublish(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("member_listing.unpublish", [], params, options);
  }
  /** Change the member listing: `PATCH /v1/member_listing`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("member_listing.update", [], params, options);
  }
  /** Withdraw from review: `POST /v1/member_listing/withdraw`, `params` in the body. */
  withdraw(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("member_listing.withdraw", [], params, options);
  }
}

/** The `member_sign_ins` operations. */
export class MemberSignIns extends Resource {
  /** List how members sign in: `GET /v1/members/sign_ins`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("member_sign_ins.list", [], params, options);
  }
}

/** The `members` operations. */
export class Members extends Resource {
  /** Get a member listing: `GET /v1/public/members/{slug}`, `params` in the query. */
  get(slug: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("members.get", [slug], params, options);
  }
  /** List the member directory: `GET /v1/public/members`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("members.list", [], params, options);
  }
}

/** The `overview` operations. */
export class Overview extends Resource {
  /** Read the overview: `GET /v1/overview`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("overview.get", [], params, options);
  }
}

/** The `partner_brand` operations. */
export class PartnerBrand extends Resource {
  /** Read your brand and contract: `GET /v1/partner/brand`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("partner_brand.get", [], params, options);
  }
  /** Set your brand: `PATCH /v1/partner/brand`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("partner_brand.update", [], params, options);
  }
}

/** The `partner_revenue_share` operations. */
export class PartnerRevenueShare extends Resource {
  /** Read your revenue share: `GET /v1/partner/revenue_share`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("partner_revenue_share.get", [], params, options);
  }
  /** Download a statement: `GET /v1/partner/revenue_share/{period}/statement`, `params` in the query. */
  statement(period: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("partner_revenue_share.statement", [period], params, options);
  }
}

/** The `partner_workspaces` operations. */
export class PartnerWorkspaces extends Resource {
  /** Add an end customer: `POST /v1/partner/workspaces`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("partner_workspaces.create", [], params, options);
  }
  /** Read an end customer: `GET /v1/partner/workspaces/{workspace_id}`, `params` in the query. */
  get(workspaceId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("partner_workspaces.get", [workspaceId], params, options);
  }
  /** List your end customers: `GET /v1/partner/workspaces`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("partner_workspaces.list", [], params, options);
  }
  /** Resume an end customer: `POST /v1/partner/workspaces/{workspace_id}/resume`, `params` in the body. */
  resume(workspaceId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("partner_workspaces.resume", [workspaceId], params, options);
  }
  /** Suspend an end customer: `POST /v1/partner/workspaces/{workspace_id}/suspend`, `params` in the body. */
  suspend(workspaceId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("partner_workspaces.suspend", [workspaceId], params, options);
  }
}

/** The `plan` operations. */
export class Plan extends Resource {
  /** Change the plan: `POST /v1/billing/plan`, `params` in the body. */
  change(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("plan.change", [], params, options);
  }
  /** Preview a plan change: `GET /v1/billing/plan/preview`, `params` in the query. */
  preview(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("plan.preview", [], params, options);
  }
}

/** The `plans` operations. */
export class Plans extends Resource {
  /** List the plans and prices: `GET /v1/plans`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("plans.list", [], params, options);
  }
}

/** The `plugin_keys` operations. */
export class PluginKeys extends Resource {
  /** Create a plugin key: `POST /v1/plugin_keys`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("plugin_keys.create", [], params, options);
  }
  /** List plugin keys: `GET /v1/plugin_keys`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("plugin_keys.list", [], params, options);
  }
  /** Revoke a plugin key: `POST /v1/plugin_keys/{plugin_key_id}/revoke`, `params` in the body. */
  revoke(pluginKeyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("plugin_keys.revoke", [pluginKeyId], params, options);
  }
  /** Roll a plugin key: `POST /v1/plugin_keys/{plugin_key_id}/roll`, `params` in the body. */
  roll(pluginKeyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("plugin_keys.roll", [pluginKeyId], params, options);
  }
}

/** The `policies` operations. */
export class Policies extends Resource {
  /** Compare two policy versions: `GET /v1/systems/{system}/policies/compare`, `params` in the query. */
  compare(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("policies.compare", [system], params, options);
  }
  /** Draft a policy: `POST /v1/systems/{system}/policies`, `params` in the body. */
  create(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("policies.create", [system], params, options);
  }
  /** Discard a policy draft: `DELETE /v1/policies/{policy_id}`, `params` in the query. */
  discard(policyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("policies.discard", [policyId], params, options);
  }
  /** Get a policy version: `GET /v1/policies/{policie_id}`, `params` in the query. */
  get(policieId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("policies.get", [policieId], params, options);
  }
  /** List a system's policies: `GET /v1/systems/{system}/policies`, `params` in the query. */
  list(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("policies.list", [system], params, options);
  }
  /** Publish a policy: `POST /v1/policies/{policy_id}/publish`, `params` in the body. */
  publish(policyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("policies.publish", [policyId], params, options);
  }
  /** Edit a policy draft: `PATCH /v1/policies/{policy_id}`, `params` in the body. */
  update(policyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("policies.update", [policyId], params, options);
  }
}

/** The `public_verifications` operations. */
export class PublicVerifications extends Resource {
  /** Check a file: `POST /v1/public/verifications`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("public_verifications.create", [], params, options);
  }
  /** Report a wrong result: `POST /v1/public/verifications/{verification_id}/feedback`, `params` in the body. */
  feedback(verificationId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("public_verifications.feedback", [verificationId], params, options);
  }
  /** Get a signed result: `GET /v1/public/verifications/{verification_id}/result`, `params` in the query. */
  result(verificationId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("public_verifications.result", [verificationId], params, options);
  }
}

/** The `public_verify_pages` operations. */
export class PublicVerifyPages extends Resource {
  /** Read a verify page: `GET /v1/public/verify_pages/{slug}`, `params` in the query. */
  get(slug: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("public_verify_pages.get", [slug], params, options);
  }
}

/** The `realtime` operations. */
export class Realtime extends Resource {
  /** Mint a realtime token: `POST /v1/realtime/tokens`, `params` in the body. */
  createToken(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("realtime.create_token", [], params, options);
  }
}

/** The `receipts` operations. */
export class Receipts extends Resource {
  /** Download a receipt: `GET /v1/receipts/{receipt_id}/file`, `params` in the query. */
  download(receiptId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("receipts.download", [receiptId], params, options);
  }
  /** Get a receipt: `GET /v1/receipts/{receipt_id}`, `params` in the query. */
  get(receiptId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("receipts.get", [receiptId], params, options);
  }
  /** List receipts: `GET /v1/receipts`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("receipts.list", [], params, options);
  }
}

/** The `recover` operations. */
export class Recover extends Resource {
  /** List the soft binding algorithms: `GET /c2pa/softbinding/services/supportedAlgorithms`, `params` in the query. */
  algorithms(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("recover.algorithms", [], params, options);
  }
  /** Recover a credential from a binding: `POST /c2pa/softbinding/matches/byBinding`, `params` in the body. */
  byBinding(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("recover.by_binding", [], params, options);
  }
  /** Find manifests by a soft binding value: `GET /c2pa/softbinding/matches/byBinding`, `params` in the query. */
  byBindingQuery(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("recover.by_binding_query", [], params, options);
  }
  /** Recover a credential from a file: `POST /c2pa/softbinding/matches/byContent`, `params` in the body. */
  byContent(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("recover.by_content", [], params, options);
  }
  /** Get a recovered manifest: `GET /c2pa/softbinding/manifests/{manifestId}`, `params` in the query. */
  manifest(manifestId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("recover.manifest", [manifestId], params, options);
  }
}

/** The `renewal_agents` operations. */
export class RenewalAgents extends Resource {
  /** List renewal daemons: `GET /v1/renewal_agents`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("renewal_agents.list", [], params, options);
  }
}

/** The `route_reports` operations. */
export class RouteReports extends Resource {
  /** Report a route's day: `POST /v1/routes/{route_id}/reports`, `params` in the body. */
  create(routeId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("route_reports.create", [routeId], params, options);
  }
}

/** The `routes` operations. */
export class Routes extends Resource {
  /** Read a capability record: `GET /v1/public/routes/{workspace}`, `params` in the query. */
  capabilityRecord(workspace: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("routes.capability_record", [workspace], params, options);
  }
  /** Add a route: `POST /v1/routes`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("routes.create", [], params, options);
  }
  /** Remove a route: `DELETE /v1/routes/{route_id}`, `params` in the query. */
  delete(routeId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("routes.delete", [routeId], params, options);
  }
  /** Find eligible routes: `GET /v1/routes/eligible`, `params` in the query. */
  eligible(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("routes.eligible", [], params, options);
  }
  /** Export routes: `GET /v1/routes/export`, `params` in the query. */
  export(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("routes.export", [], params, options);
  }
  /** Get a route: `GET /v1/routes/{route_id}`, `params` in the query. */
  get(routeId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("routes.get", [routeId], params, options);
  }
  /** Import routes: `POST /v1/routes/import`, `params` in the body. */
  import(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("routes.import", [], params, options);
  }
  /** List routes: `GET /v1/routes`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("routes.list", [], params, options);
  }
  /** Change a route: `PATCH /v1/routes/{route_id}`, `params` in the body. */
  update(routeId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("routes.update", [routeId], params, options);
  }
  /** Verify a route: `POST /v1/routes/{route_id}/verify`, `params` in the body. */
  verify(routeId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("routes.verify", [routeId], params, options);
  }
}

/** The `sales_meetings` operations. */
export class SalesMeetings extends Resource {
  /** List meetings with sales: `GET /v1/sales_meetings`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("sales_meetings.list", [], params, options);
  }
  /** List times to meet sales: `GET /v1/sales_meetings/slots`, `params` in the query. */
  slots(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("sales_meetings.slots", [], params, options);
  }
}

/** The `search` operations. */
export class Search extends Resource {
  /** Search the workspace: `GET /v1/search`, `params` in the query. */
  query(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("search.query", [], params, options);
  }
}

/** The `settings_certificates` operations. */
export class SettingsCertificates extends Resource {
  /** Read the certificate settings: `GET /v1/settings/certificates`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_certificates.get", [], params, options);
  }
  /** Change the certificate settings: `PATCH /v1/settings/certificates`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_certificates.update", [], params, options);
  }
}

/** The `settings_classify` operations. */
export class SettingsClassify extends Resource {
  /** Read the classifier defaults: `GET /v1/settings/classify`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_classify.get", [], params, options);
  }
  /** Change the classifier defaults: `PATCH /v1/settings/classify`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_classify.update", [], params, options);
  }
}

/** The `settings_data` operations. */
export class SettingsData extends Resource {
  /** Read the data settings: `GET /v1/settings/data`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_data.get", [], params, options);
  }
}

/** The `settings_disclose` operations. */
export class SettingsDisclose extends Resource {
  /** Read the disclosure defaults: `GET /v1/settings/disclose`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_disclose.get", [], params, options);
  }
  /** Change the disclosure defaults: `PATCH /v1/settings/disclose`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_disclose.update", [], params, options);
  }
}

/** The `settings_documents` operations. */
export class SettingsDocuments extends Resource {
  /** Read the document signing settings: `GET /v1/settings/documents`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_documents.get", [], params, options);
  }
  /** Change the document signing settings: `PATCH /v1/settings/documents`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_documents.update", [], params, options);
  }
}

/** The `settings_general` operations. */
export class SettingsGeneral extends Resource {
  /** Read the general settings: `GET /v1/settings/general`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_general.get", [], params, options);
  }
}

/** The `settings_marking` operations. */
export class SettingsMarking extends Resource {
  /** Read the marking defaults: `GET /v1/settings/marking`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_marking.get", [], params, options);
  }
  /** Change the marking defaults: `PATCH /v1/settings/marking`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_marking.update", [], params, options);
  }
}

/** The `settings_notifications` operations. */
export class SettingsNotifications extends Resource {
  /** Read the notice defaults: `GET /v1/settings/notifications`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_notifications.get", [], params, options);
  }
  /** Change a notice default: `PATCH /v1/settings/notifications`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_notifications.update", [], params, options);
  }
}

/** The `settings_security` operations. */
export class SettingsSecurity extends Resource {
  /** Read the sign-in settings: `GET /v1/settings/security`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_security.get", [], params, options);
  }
  /** Test single sign-on: `POST /v1/settings/security/test`, `params` in the body. */
  test(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_security.test", [], params, options);
  }
  /** Change the sign-in settings: `PATCH /v1/settings/security`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_security.update", [], params, options);
  }
}

/** The `settings_uses` operations. */
export class SettingsUses extends Resource {
  /** Read the workspace's uses: `GET /v1/settings/uses`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_uses.get", [], params, options);
  }
  /** Change the workspace's uses: `PATCH /v1/settings/uses`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_uses.update", [], params, options);
  }
}

/** The `settings_verify_pages` operations. */
export class SettingsVerifyPages extends Resource {
  /** Read the verify page defaults: `GET /v1/settings/verify_pages`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_verify_pages.get", [], params, options);
  }
  /** Change the verify page defaults: `PATCH /v1/settings/verify_pages`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("settings_verify_pages.update", [], params, options);
  }
}

/** The `setup` operations. */
export class Setup extends Resource {
  /** Answer a setup step: `PATCH /v1/setup`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("setup.update", [], params, options);
  }
}

/** The `setup_steps` operations. */
export class SetupSteps extends Resource {
  /** Dismiss a setup step: `POST /v1/overview/setup/{step}/dismiss`, `params` in the body. */
  dismiss(step: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("setup_steps.dismiss", [step], params, options);
  }
  /** Bring back a setup step: `POST /v1/overview/setup/{step}/restore`, `params` in the body. */
  restore(step: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("setup_steps.restore", [step], params, options);
  }
}

/** The `shared_results` operations. */
export class SharedResults extends Resource {
  /** Read a shared result: `GET /v1/public/shared_results/{slug}`, `params` in the query. */
  get(slug: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("shared_results.get", [slug], params, options);
  }
}

/** The `signatures` operations. */
export class Signatures extends Resource {
  /** Sign a digest: `POST /v1/signatures`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("signatures.create", [], params, options);
  }
}

/** The `signed_documents` operations. */
export class SignedDocuments extends Resource {
  /** Read a signed document: `GET /v1/signed_documents/{signed_document_id}`, `params` in the query. */
  get(signedDocumentId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("signed_documents.get", [signedDocumentId], params, options);
  }
}

/** The `signing_log` operations. */
export class SigningLog extends Resource {
  /** Export the signing log: `GET /v1/signing_log/export`, `params` in the query. */
  export(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("signing_log.export", [], params, options);
  }
  /** Read the signing log: `GET /v1/signing_log`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("signing_log.list", [], params, options);
  }
}

/** The `signups` operations. */
export class Signups extends Resource {
  /** Sign up: `POST /v1/signups`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("signups.create", [], params, options);
  }
  /** Verify a sign-up: `POST /v1/signups/{signup_id}/verify`, `params` in the body. */
  verify(signupId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("signups.verify", [signupId], params, options);
  }
}

/** The `sso` operations. */
export class Sso extends Resource {
  /** Find how an email signs in: `GET /v1/sso/discover`, `params` in the query. */
  discover(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("sso.discover", [], params, options);
  }
  /** Sign in with single sign-on: `POST /v1/sso/start`, `params` in the body. */
  start(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("sso.start", [], params, options);
  }
}

/** The `sso_sign_ins` operations. */
export class SsoSignIns extends Resource {
  /** List single sign-on attempts: `GET /v1/settings/security/sign_ins`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("sso_sign_ins.list", [], params, options);
  }
}

/** The `support_tickets` operations. */
export class SupportTickets extends Resource {
  /** Open a support ticket: `POST /v1/support/tickets`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("support_tickets.create", [], params, options);
  }
  /** List your support tickets: `GET /v1/support/tickets`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("support_tickets.list", [], params, options);
  }
}

/** The `systems` operations. */
export class Systems extends Resource {
  /** Create a system: `POST /v1/systems`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("systems.create", [], params, options);
  }
  /** Get a system: `GET /v1/systems/{system_id}`, `params` in the query. */
  get(systemId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("systems.get", [systemId], params, options);
  }
  /** List systems: `GET /v1/systems`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("systems.list", [], params, options);
  }
  /** Retire a system: `POST /v1/systems/{system_id}/retire`, `params` in the body. */
  retire(systemId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("systems.retire", [systemId], params, options);
  }
  /** Submit a system for validation: `POST /v1/systems/{system_id}/submit_validation`, `params` in the body. */
  submitValidation(systemId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("systems.submit_validation", [systemId], params, options);
  }
  /** Change a system: `PATCH /v1/systems/{system_id}`, `params` in the body. */
  update(systemId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("systems.update", [systemId], params, options);
  }
}

/** The `test_runs` operations. */
export class TestRuns extends Resource {
  /** Start a test run: `POST /v1/systems/{system}/test_runs`, `params` in the body. */
  create(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("test_runs.create", [system], params, options);
  }
  /** Get a test run: `GET /v1/test_runs/{test_run_id}`, `params` in the query. */
  get(testRunId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("test_runs.get", [testRunId], params, options);
  }
  /** List test runs: `GET /v1/systems/{system}/test_runs`, `params` in the query. */
  list(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("test_runs.list", [system], params, options);
  }
}

/** The `test_triggers` operations. */
export class TestTriggers extends Resource {
  /** Trigger a sample event: `POST /v1/test_triggers`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("test_triggers.create", [], params, options);
  }
}

/** The `timestamp_authority` operations. */
export class TimestampAuthority extends Resource {
  /** Read the timestamp endpoint: `GET /v1/timestamp_authority`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("timestamp_authority.get", [], params, options);
  }
}

/** The `timestamps` operations. */
export class Timestamps extends Resource {
  /** Timestamp a hash: a classical token, a post-quantum one, or both: `POST /v1/timestamps`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("timestamps.create", [], params, options);
  }
  /** Get a timestamp: `GET /v1/timestamps/{timestamp_id}`, `params` in the query. */
  get(timestampId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("timestamps.get", [timestampId], params, options);
  }
  /** List timestamps: `GET /v1/timestamps`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("timestamps.list", [], params, options);
  }
  /** Download a timestamp token: `GET /v1/timestamps/{timestamp_id}/token`, `params` in the query. */
  token(timestampId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("timestamps.token", [timestampId], params, options);
  }
  /** Verify a timestamp token against widar's roots: `POST /v1/timestamps/verify`, `params` in the body. */
  verify(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("timestamps.verify", [], params, options);
  }
}

/** The `trust_page` operations. */
export class TrustPage extends Resource {
  /** Read the trust page: `GET /v1/trust_page`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("trust_page.get", [], params, options);
  }
  /** Publish the trust page: `POST /v1/trust_page/publish`, `params` in the body. */
  publish(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("trust_page.publish", [], params, options);
  }
  /** Unpublish the trust page: `POST /v1/trust_page/unpublish`, `params` in the body. */
  unpublish(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("trust_page.unpublish", [], params, options);
  }
  /** Change the trust page: `PATCH /v1/trust_page`, `params` in the body. */
  update(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("trust_page.update", [], params, options);
  }
}

/** The `trust_pages` operations. */
export class TrustPages extends Resource {
  /** Read a trust page: `GET /v1/public/trust_pages/{slug}`, `params` in the query. */
  get(slug: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("trust_pages.get", [slug], params, options);
  }
}

/** The `tsa_certificates` operations. */
export class TsaCertificates extends Resource {
  /** List the TSA certificates: `GET /v1/tsa_certificates`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("tsa_certificates.list", [], params, options);
  }
}

/** The `tsa_credentials` operations. */
export class TsaCredentials extends Resource {
  /** Create a TSA credential: `POST /v1/tsa_credentials`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("tsa_credentials.create", [], params, options);
  }
  /** List TSA credentials: `GET /v1/tsa_credentials`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("tsa_credentials.list", [], params, options);
  }
  /** Revoke a TSA credential: `POST /v1/tsa_credentials/{tsa_credential_id}/revoke`, `params` in the body. */
  revoke(tsaCredentialId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("tsa_credentials.revoke", [tsaCredentialId], params, options);
  }
}

/** The `upgrade_requests` operations. */
export class UpgradeRequests extends Resource {
  /** List upgrade requests: `GET /v1/upgrade_requests`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("upgrade_requests.list", [], params, options);
  }
}

/** The `uploads` operations. */
export class Uploads extends Resource {
  /** Upload files: `POST /v1/uploads`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("uploads.create", [], params, options);
  }
  /** Read an upload: `GET /v1/uploads/{upload_id}`, `params` in the query. */
  get(uploadId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("uploads.get", [uploadId], params, options);
  }
}

/** The `usage` operations. */
export class Usage extends Resource {
  /** Read usage: `GET /v1/usage`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("usage.get", [], params, options);
  }
}

/** The `verifications` operations. */
export class Verifications extends Resource {
  /** Verify a file: `POST /v1/verifications`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verifications.create", [], params, options);
  }
  /** Export verifications: `GET /v1/verifications/export`, `params` in the query. */
  export(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verifications.export", [], params, options);
  }
  /** Get a verification: `GET /v1/verifications/{verification_id}`, `params` in the query. */
  get(verificationId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verifications.get", [verificationId], params, options);
  }
  /** List verifications: `GET /v1/verifications`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verifications.list", [], params, options);
  }
  /** Get the signed result: `GET /v1/verifications/{verification_id}/result`, `params` in the query. */
  result(verificationId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verifications.result", [verificationId], params, options);
  }
  /** Share a result: `POST /v1/verifications/{verification_id}/share`, `params` in the body. */
  share(verificationId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verifications.share", [verificationId], params, options);
  }
  /** Stop sharing a verification's result: `DELETE /v1/verifications/{verification_id}/share`, `params` in the query. */
  unshare(verificationId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verifications.unshare", [verificationId], params, options);
  }
  /** Change a verification's notes: `PATCH /v1/verifications/{verification_id}`, `params` in the body. */
  update(verificationId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verifications.update", [verificationId], params, options);
  }
}

/** The `verify_page_feedback` operations. */
export class VerifyPageFeedback extends Resource {
  /** List reports of a wrong result: `GET /v1/verify_pages/{verify_page_id}/feedback`, `params` in the query. */
  list(verifyPageId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verify_page_feedback.list", [verifyPageId], params, options);
  }
  /** Mark a report reviewed: `POST /v1/verify_pages/{verify_page_id}/feedback/{feedback_id}/review`, `params` in the body. */
  review(verifyPageId: string, feedbackId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verify_page_feedback.review", [verifyPageId, feedbackId], params, options);
  }
}

/** The `verify_pages` operations. */
export class VerifyPages extends Resource {
  /** Check against a verify page: `POST /v1/public/verify_pages/{slug}/verifications`, `params` in the body. */
  check(slug: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verify_pages.check", [slug], params, options);
  }
  /** Create a system's verify page: `POST /v1/verify_pages`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verify_pages.create", [], params, options);
  }
  /** Get a verify page: `GET /v1/verify_pages/{verify_page_id}`, `params` in the query. */
  get(verifyPageId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verify_pages.get", [verifyPageId], params, options);
  }
  /** List verify pages: `GET /v1/verify_pages`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verify_pages.list", [], params, options);
  }
  /** Publish a verify page: `POST /v1/verify_pages/{verify_page_id}/publish`, `params` in the body. */
  publish(verifyPageId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verify_pages.publish", [verifyPageId], params, options);
  }
  /** Unpublish a verify page: `POST /v1/verify_pages/{verify_page_id}/unpublish`, `params` in the body. */
  unpublish(verifyPageId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verify_pages.unpublish", [verifyPageId], params, options);
  }
  /** Change a verify page: `PATCH /v1/verify_pages/{verify_page_id}`, `params` in the body. */
  update(verifyPageId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("verify_pages.update", [verifyPageId], params, options);
  }
}

/** The `watermark_keys` operations. */
export class WatermarkKeys extends Resource {
  /** Get a watermark key: `GET /v1/watermark_keys/{watermark_key_id}`, `params` in the query. */
  get(watermarkKeyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("watermark_keys.get", [watermarkKeyId], params, options);
  }
  /** Import a key for attribution: `POST /v1/watermark_keys/import`, `params` in the body. */
  import(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("watermark_keys.import", [], params, options);
  }
  /** Move a registered key to attribution: `POST /v1/watermark_keys/{watermark_key_id}/import`, `params` in the body. */
  importRegistered(watermarkKeyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("watermark_keys.import_registered", [watermarkKeyId], params, options);
  }
  /** List a system's watermark keys: `GET /v1/systems/{system}/watermark_keys`, `params` in the query. */
  list(system: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("watermark_keys.list", [system], params, options);
  }
  /** List registered and imported keys: `GET /v1/watermark_keys`, `params` in the query. */
  listImported(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("watermark_keys.list_imported", [], params, options);
  }
  /** Register a key for detection: `POST /v1/watermark_keys/register`, `params` in the body. */
  register(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("watermark_keys.register", [], params, options);
  }
  /** Reply to staff: `POST /v1/watermark_keys/{watermark_key_id}/messages`, `params` in the body. */
  reply(watermarkKeyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("watermark_keys.reply", [watermarkKeyId], params, options);
  }
  /** Rotate a watermark key: `POST /v1/watermark_keys/{watermark_key_id}/rotate`, `params` in the body. */
  rotate(watermarkKeyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("watermark_keys.rotate", [watermarkKeyId], params, options);
  }
  /** Send the wrapped key: `POST /v1/watermark_keys/{watermark_key_id}/material`, `params` in the body. */
  sendMaterial(watermarkKeyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("watermark_keys.send_material", [watermarkKeyId], params, options);
  }
  /** Withdraw a key: `POST /v1/watermark_keys/{watermark_key_id}/withdraw`, `params` in the body. */
  withdraw(watermarkKeyId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("watermark_keys.withdraw", [watermarkKeyId], params, options);
  }
}

/** The `webhook_deliveries` operations. */
export class WebhookDeliveries extends Resource {
  /** Get a webhook delivery: `GET /v1/webhook_deliveries/{delivery_id}`, `params` in the query. */
  get(deliveryId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhook_deliveries.get", [deliveryId], params, options);
  }
  /** List webhook deliveries: `GET /v1/webhook_deliveries`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhook_deliveries.list", [], params, options);
  }
  /** Resend a delivery: `POST /v1/webhook_deliveries/{delivery_id}/resend`, `params` in the body. */
  resend(deliveryId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhook_deliveries.resend", [deliveryId], params, options);
  }
}

/** The `webhook_inbox` operations. */
export class WebhookInbox extends Resource {
  /** Clear the webhook inbox: `DELETE /v1/webhook_inbox/requests`, `params` in the query. */
  clear(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhook_inbox.clear", [], params, options);
  }
  /** Read the webhook inbox: `GET /v1/webhook_inbox`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhook_inbox.get", [], params, options);
  }
}

/** The `webhooks` operations. */
export class Webhooks extends Resource {
  /** Create a webhook endpoint: `POST /v1/webhook_endpoints`, `params` in the body. */
  create(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhooks.create", [], params, options);
  }
  /** Delete a webhook endpoint: `DELETE /v1/webhook_endpoints/{endpoint_id}`, `params` in the query. */
  delete(endpointId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhooks.delete", [endpointId], params, options);
  }
  /** Get a webhook endpoint: `GET /v1/webhook_endpoints/{endpoint_id}`, `params` in the query. */
  get(endpointId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhooks.get", [endpointId], params, options);
  }
  /** Read webhook health: `GET /v1/webhook_endpoints/health`, `params` in the query. */
  health(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhooks.health", [], params, options);
  }
  /** List webhook endpoints: `GET /v1/webhook_endpoints`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhooks.list", [], params, options);
  }
  /** Read the webhook public key: `GET /v1/webhooks/public_key`, `params` in the query. */
  publicKey(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhooks.public_key", [], params, options);
  }
  /** Resend missed deliveries: `POST /v1/webhook_endpoints/{endpoint_id}/recover`, `params` in the body. */
  recover(endpointId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhooks.recover", [endpointId], params, options);
  }
  /** Roll a webhook secret: `POST /v1/webhook_endpoints/{endpoint_id}/roll_secret`, `params` in the body. */
  rollSecret(endpointId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhooks.roll_secret", [endpointId], params, options);
  }
  /** Send a test event: `POST /v1/webhook_endpoints/{endpoint_id}/test`, `params` in the body. */
  test(endpointId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhooks.test", [endpointId], params, options);
  }
  /** Change a webhook endpoint: `PATCH /v1/webhook_endpoints/{endpoint_id}`, `params` in the body. */
  update(endpointId: string, params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("webhooks.update", [endpointId], params, options);
  }
}

/** The `workspace` operations. */
export class Workspace extends Resource {
  /** Read the workspace: `GET /v1/workspace`, `params` in the query. */
  get(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("workspace.get", [], params, options);
  }
}

/** The `workspace_members` operations. */
export class WorkspaceMembers extends Resource {
  /** List the members: `GET /v1/members`, `params` in the query. */
  list(params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.call("workspace_members.list", [], params, options);
  }
}

/** Every resource, one property each. */
export interface Resources {
  readonly accessRequests: AccessRequests;
  readonly accreditations: Accreditations;
  readonly addons: Addons;
  readonly agentPayments: AgentPayments;
  readonly agentPrompts: AgentPrompts;
  readonly alertRules: AlertRules;
  readonly apiLogs: ApiLogs;
  readonly assistantActions: AssistantActions;
  readonly attestationMeasurements: AttestationMeasurements;
  readonly attestations: Attestations;
  readonly badge: Badge;
  readonly billing: Billing;
  readonly billingActivity: BillingActivity;
  readonly certificateLog: CertificateLog;
  readonly certificates: Certificates;
  readonly checkoutSessions: CheckoutSessions;
  readonly classifications: Classifications;
  readonly compliance: Compliance;
  readonly complianceAlerts: ComplianceAlerts;
  readonly complianceChecks: ComplianceChecks;
  readonly compliancePacks: CompliancePacks;
  readonly complianceTasks: ComplianceTasks;
  readonly connections: Connections;
  readonly conversations: Conversations;
  readonly credit: Credit;
  readonly detectionMembership: DetectionMembership;
  readonly detectionSettings: DetectionSettings;
  readonly disclosureKits: DisclosureKits;
  readonly disclosureLabels: DisclosureLabels;
  readonly domains: Domains;
  readonly downloads: Downloads;
  readonly enrolmentTokens: EnrolmentTokens;
  readonly eventTypes: EventTypes;
  readonly events: Events;
  readonly evidencePacks: EvidencePacks;
  readonly evidenceRecord: EvidenceRecord;
  readonly evidenceShares: EvidenceShares;
  readonly externalSchemes: ExternalSchemes;
  readonly heldItems: HeldItems;
  readonly hostedManifests: HostedManifests;
  readonly installManifests: InstallManifests;
  readonly installSignatures: InstallSignatures;
  readonly installs: Installs;
  readonly interopVerifications: InteropVerifications;
  readonly invites: Invites;
  readonly keyCheck: KeyCheck;
  readonly keys: Keys;
  readonly legalEntity: LegalEntity;
  readonly legalEntityMessages: LegalEntityMessages;
  readonly licensees: Licensees;
  readonly manifests: Manifests;
  readonly markRecords: MarkRecords;
  readonly marking: Marking;
  readonly markingBatches: MarkingBatches;
  readonly markingFailures: MarkingFailures;
  readonly markingStats: MarkingStats;
  readonly markings: Markings;
  readonly mcpServer: McpServer;
  readonly memberListing: MemberListing;
  readonly memberSignIns: MemberSignIns;
  readonly members: Members;
  readonly overview: Overview;
  readonly partnerBrand: PartnerBrand;
  readonly partnerRevenueShare: PartnerRevenueShare;
  readonly partnerWorkspaces: PartnerWorkspaces;
  readonly plan: Plan;
  readonly plans: Plans;
  readonly pluginKeys: PluginKeys;
  readonly policies: Policies;
  readonly publicVerifications: PublicVerifications;
  readonly publicVerifyPages: PublicVerifyPages;
  readonly realtime: Realtime;
  readonly receipts: Receipts;
  readonly recover: Recover;
  readonly renewalAgents: RenewalAgents;
  readonly routeReports: RouteReports;
  readonly routes: Routes;
  readonly salesMeetings: SalesMeetings;
  readonly search: Search;
  readonly settingsCertificates: SettingsCertificates;
  readonly settingsClassify: SettingsClassify;
  readonly settingsData: SettingsData;
  readonly settingsDisclose: SettingsDisclose;
  readonly settingsDocuments: SettingsDocuments;
  readonly settingsGeneral: SettingsGeneral;
  readonly settingsMarking: SettingsMarking;
  readonly settingsNotifications: SettingsNotifications;
  readonly settingsSecurity: SettingsSecurity;
  readonly settingsUses: SettingsUses;
  readonly settingsVerifyPages: SettingsVerifyPages;
  readonly setup: Setup;
  readonly setupSteps: SetupSteps;
  readonly sharedResults: SharedResults;
  readonly signatures: Signatures;
  readonly signedDocuments: SignedDocuments;
  readonly signingLog: SigningLog;
  readonly signups: Signups;
  readonly sso: Sso;
  readonly ssoSignIns: SsoSignIns;
  readonly supportTickets: SupportTickets;
  readonly systems: Systems;
  readonly testRuns: TestRuns;
  readonly testTriggers: TestTriggers;
  readonly timestampAuthority: TimestampAuthority;
  readonly timestamps: Timestamps;
  readonly trustPage: TrustPage;
  readonly trustPages: TrustPages;
  readonly tsaCertificates: TsaCertificates;
  readonly tsaCredentials: TsaCredentials;
  readonly upgradeRequests: UpgradeRequests;
  readonly uploads: Uploads;
  readonly usage: Usage;
  readonly verifications: Verifications;
  readonly verifyPageFeedback: VerifyPageFeedback;
  readonly verifyPages: VerifyPages;
  readonly watermarkKeys: WatermarkKeys;
  readonly webhookDeliveries: WebhookDeliveries;
  readonly webhookInbox: WebhookInbox;
  readonly webhooks: Webhooks;
  readonly workspace: Workspace;
  readonly workspaceMembers: WorkspaceMembers;
}

export const RESOURCES = {
  accessRequests: AccessRequests,
  accreditations: Accreditations,
  addons: Addons,
  agentPayments: AgentPayments,
  agentPrompts: AgentPrompts,
  alertRules: AlertRules,
  apiLogs: ApiLogs,
  assistantActions: AssistantActions,
  attestationMeasurements: AttestationMeasurements,
  attestations: Attestations,
  badge: Badge,
  billing: Billing,
  billingActivity: BillingActivity,
  certificateLog: CertificateLog,
  certificates: Certificates,
  checkoutSessions: CheckoutSessions,
  classifications: Classifications,
  compliance: Compliance,
  complianceAlerts: ComplianceAlerts,
  complianceChecks: ComplianceChecks,
  compliancePacks: CompliancePacks,
  complianceTasks: ComplianceTasks,
  connections: Connections,
  conversations: Conversations,
  credit: Credit,
  detectionMembership: DetectionMembership,
  detectionSettings: DetectionSettings,
  disclosureKits: DisclosureKits,
  disclosureLabels: DisclosureLabels,
  domains: Domains,
  downloads: Downloads,
  enrolmentTokens: EnrolmentTokens,
  eventTypes: EventTypes,
  events: Events,
  evidencePacks: EvidencePacks,
  evidenceRecord: EvidenceRecord,
  evidenceShares: EvidenceShares,
  externalSchemes: ExternalSchemes,
  heldItems: HeldItems,
  hostedManifests: HostedManifests,
  installManifests: InstallManifests,
  installSignatures: InstallSignatures,
  installs: Installs,
  interopVerifications: InteropVerifications,
  invites: Invites,
  keyCheck: KeyCheck,
  keys: Keys,
  legalEntity: LegalEntity,
  legalEntityMessages: LegalEntityMessages,
  licensees: Licensees,
  manifests: Manifests,
  markRecords: MarkRecords,
  marking: Marking,
  markingBatches: MarkingBatches,
  markingFailures: MarkingFailures,
  markingStats: MarkingStats,
  markings: Markings,
  mcpServer: McpServer,
  memberListing: MemberListing,
  memberSignIns: MemberSignIns,
  members: Members,
  overview: Overview,
  partnerBrand: PartnerBrand,
  partnerRevenueShare: PartnerRevenueShare,
  partnerWorkspaces: PartnerWorkspaces,
  plan: Plan,
  plans: Plans,
  pluginKeys: PluginKeys,
  policies: Policies,
  publicVerifications: PublicVerifications,
  publicVerifyPages: PublicVerifyPages,
  realtime: Realtime,
  receipts: Receipts,
  recover: Recover,
  renewalAgents: RenewalAgents,
  routeReports: RouteReports,
  routes: Routes,
  salesMeetings: SalesMeetings,
  search: Search,
  settingsCertificates: SettingsCertificates,
  settingsClassify: SettingsClassify,
  settingsData: SettingsData,
  settingsDisclose: SettingsDisclose,
  settingsDocuments: SettingsDocuments,
  settingsGeneral: SettingsGeneral,
  settingsMarking: SettingsMarking,
  settingsNotifications: SettingsNotifications,
  settingsSecurity: SettingsSecurity,
  settingsUses: SettingsUses,
  settingsVerifyPages: SettingsVerifyPages,
  setup: Setup,
  setupSteps: SetupSteps,
  sharedResults: SharedResults,
  signatures: Signatures,
  signedDocuments: SignedDocuments,
  signingLog: SigningLog,
  signups: Signups,
  sso: Sso,
  ssoSignIns: SsoSignIns,
  supportTickets: SupportTickets,
  systems: Systems,
  testRuns: TestRuns,
  testTriggers: TestTriggers,
  timestampAuthority: TimestampAuthority,
  timestamps: Timestamps,
  trustPage: TrustPage,
  trustPages: TrustPages,
  tsaCertificates: TsaCertificates,
  tsaCredentials: TsaCredentials,
  upgradeRequests: UpgradeRequests,
  uploads: Uploads,
  usage: Usage,
  verifications: Verifications,
  verifyPageFeedback: VerifyPageFeedback,
  verifyPages: VerifyPages,
  watermarkKeys: WatermarkKeys,
  webhookDeliveries: WebhookDeliveries,
  webhookInbox: WebhookInbox,
  webhooks: Webhooks,
  workspace: Workspace,
  workspaceMembers: WorkspaceMembers,
} as const;
