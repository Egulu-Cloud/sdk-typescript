// SPDX-License-Identifier: Apache-2.0
/** Auto-generated Egulu Cloud TypeScript SDK operations from OpenAPI 3.1 */
export interface ParameterMeta {
    name: string;
    in: string;
    required: boolean;
    type: string;
}
export interface OperationMeta {
    operationId: string;
    module: string;
    method: string;
    path: string;
    hasBody: boolean;
    parameters: ParameterMeta[];
}
export interface RequestOptions {
    validateOnly?: boolean;
    requestId?: string;
    maxRetries?: number;
    /** Base of the capped exponential backoff with full jitter; default 200 ms (C-156). */
    retryDelayMs?: number;
    sleeper?: (ms: number) => Promise<void>;
    /** Random source in [0, 1) for the jitter; tests inject a fixed one. */
    random?: () => number;
    /** Cancels the call and every sleep between its attempts. */
    signal?: AbortSignal;
    /** Sent as the If-Match header (the one precondition transport; C-155). */
    ifMatch?: string;
    /** Per-attempt timeout in milliseconds, including the body; default is the client's timeoutMs. */
    timeoutMs?: number;
}
export declare const OPERATIONS: Record<string, OperationMeta>;
export declare const MODULES: Record<string, readonly string[]>;
export declare abstract class GeneratedClientBase {
    abstract execute(operationId: string, params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    accountPhoneVerificationConfirm(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    accountDeletionDelete(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    accountDeletionDeletionCheck(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    accountPhoneVerificationRequest(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    accountConnectedAppsList(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    accountConnectedAppsRevoke(params: {
        app: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accountDataExportsList(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    accountDataExportsCreate(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    accountDataExportsGet(params: {
        export: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accountDataExportsDownload(params: {
        export: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accountLinkedLoginsList(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    accountLinkedLoginsDelete(params: {
        provider: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accountLocalesGet(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    accountLocalesUpdate(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    accountNoticesList(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    accountNoticesAcknowledge(params: {
        notice: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accountNoticeAppealsAppeal(params: {
        notice: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    accountNotificationPreferencesGet(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    accountNotificationPreferencesUpdate(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    accountPasskeysList(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    accountPasskeysDelete(params: {
        passkey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accountPasskeysRename(params: {
        passkey: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    secondFactorGet(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    secondFactorBeginTotp(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    secondFactorDisableTotp(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    secondFactorFinishTotp(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    secondFactorIssueRecoveryCodes(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    accountSessionsList(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    accountSessionsRevoke(params: {
        session: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accountSessionsRevokeOthers(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    acquirerEventsReceive(params: {
        acquirer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    authToken(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authAltchaChallenge(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    authBeginAddPasskey(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authBeginEmailVerification(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authBeginForgeLink(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authBeginForgeSignin(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authBeginRecovery(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    samlSigninBegin(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    secondFactorSigninBeginEnrolment(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authBeginSignin(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authBeginSignup(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authBeginSsoSignin(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authConfirmEmail(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authDescribeCliSignin(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authExchangeApiKey(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    certificateBoundTokensExchangeApiKey(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authExchangeCliSignin(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authFinishAddPasskey(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authFinishForgeLink(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authFinishForgeSignin(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authFinishRecovery(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    samlSigninFinish(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    secondFactorSigninFinishEnrolment(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authFinishSignin(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authFinishSignup(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authFinishSsoSignin(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authIssueRecoveryCodes(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    authRefresh(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authSignOut(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    authStartCliSignin(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    secondFactorSigninVerify(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    closureReceiptsGet(params: {
        receipt: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deprecationsList(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    invitationAcceptanceAccept(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    authJwks(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    learnProgressServiceGet(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    learnProgressServiceMark(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    locationsList(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    locationsFacts(params: {
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    newsFeedList(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    accessGroupPreviewsPreview(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    accessGroupsList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accessGroupsCreate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    accessGroupsDelete(params: {
        org: string;
        accessGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accessGroupsGet(params: {
        org: string;
        accessGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accessGroupsUpdate(params: {
        org: string;
        accessGroup: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationBudgetsList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationBudgetsCreate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationBudgetsDelete(params: {
        org: string;
        budget: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationBudgetsGet(params: {
        org: string;
        budget: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationCardsList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationCardsDelete(params: {
        org: string;
        card: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationCardsSetDefault(params: {
        org: string;
        card: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationCardsFinishSetup(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationCardsSetup(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationDeletionsList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationDeletionsCreate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationDeletionsGet(params: {
        org: string;
        deletion: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    domainClaimsList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    domainClaimsCreate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    domainClaimsVerify(params: {
        org: string;
        domainClaim: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    domainOrdersGet(params: {
        org: string;
        order: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    domainsList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    domainsCreate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    domainsGet(params: {
        org: string;
        domain: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    domainsUpdate(params: {
        org: string;
        domain: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    domainsGetAuthCode(params: {
        org: string;
        domain: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    domainsGraceDelete(params: {
        org: string;
        domain: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    domainsRenew(params: {
        org: string;
        domain: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    domainsQuoteTransfer(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    domainsSearch(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    domainsTransferIn(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationGuardrailsGet(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationGuardrailsUpdate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    identityProvidersList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    identityProvidersCreate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    identityProvidersDelete(params: {
        org: string;
        identityProvider: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    identityProvidersGet(params: {
        org: string;
        identityProvider: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    invitationsList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    invitationsCreate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    invitationsRevoke(params: {
        org: string;
        invitation: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationInvoicesList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationInvoicesGet(params: {
        org: string;
        invoice: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationInvoicesPay(params: {
        org: string;
        invoice: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    membersList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    membersDelete(params: {
        org: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    membersSetRole(params: {
        org: string;
        user: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationNoticesList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationNoticesAppeal(params: {
        org: string;
        notice: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    partnerRelationshipsList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    partnerRelationshipsCreate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationPlansGet(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationProfilesGet(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationReferralsGet(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationReferralsIssueCode(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationReferralsRedeem(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationReferralsRevokeCode(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationResidencyGetResidencyPolicy(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationResidencyUpdateResidencyPolicy(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    samlProvidersList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    samlProvidersCreate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    samlProvidersDelete(params: {
        org: string;
        samlProvider: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    samlProvidersGet(params: {
        org: string;
        samlProvider: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    samlProvidersUpdate(params: {
        org: string;
        samlProvider: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    samlProvidersGetServiceProviderMetadata(params: {
        org: string;
        samlProvider: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    samlProvidersBeginTest(params: {
        org: string;
        samlProvider: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    samlProvidersFinishTest(params: {
        org: string;
        samlProvider: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    samlProvidersRefreshMetadata(params: {
        org: string;
        samlProvider: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    scimConnectionsList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    scimConnectionsCreate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    scimConnectionsGet(params: {
        org: string;
        scimConnection: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    scimConnectionsRevoke(params: {
        org: string;
        scimConnection: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationScimGroupsList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationSecondFactorAdoptionList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationSecondFactorPolicyGet(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationSecondFactorPolicyUpdate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationSignupCreditGet(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationSsoPoliciesGet(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationSsoPoliciesUpdate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationSsoSigninsList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationStatementsList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationStatementsGet(params: {
        org: string;
        statement: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationSupportCasesList(params: {
        org: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationSupportCasesCreate(params: {
        org: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationSupportCasesGet(params: {
        org: string;
        supportCase: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationSupportCasesListAttachments(params: {
        org: string;
        supportCase: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationSupportCasesCreateAttachment(params: {
        org: string;
        supportCase: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationSupportCasesGetAttachment(params: {
        org: string;
        supportCase: string;
        attachment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationSupportCasesViewAttachment(params: {
        org: string;
        supportCase: string;
        attachment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationSupportCasesListComments(params: {
        org: string;
        supportCase: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationSupportCasesCreateComment(params: {
        org: string;
        supportCase: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationSupportCasesListDrafts(params: {
        org: string;
        supportCase: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    organizationSupportCasesClose(params: {
        org: string;
        supportCase: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationSupportCasesEscalate(params: {
        org: string;
        supportCase: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    organizationSupportCasesReopen(params: {
        org: string;
        supportCase: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    priceBooksGet(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    projectsList(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    projectsCreate(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    projectsGet(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accessTokensList(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accessTokensCreate(params: {
        project: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    accessTokensDelete(params: {
        project: string;
        tokenId: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accessTransparencyEventsList(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    accessTransparencyEventsVerifyChain(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentsList(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentsCreate(params: {
        project: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    agentsDelete(params: {
        project: string;
        agent: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentsGet(params: {
        project: string;
        agent: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentsPause(params: {
        project: string;
        agent: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    agentsResume(params: {
        project: string;
        agent: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    approvalRequestsList(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    approvalRequestsGet(params: {
        project: string;
        approvalRequest: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    approvalRequestsApprove(params: {
        project: string;
        approvalRequest: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    approvalRequestsDismiss(params: {
        project: string;
        approvalRequest: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    approvalRequestsInvalidate(params: {
        project: string;
        approvalRequest: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    projectBillingGet(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectBillingEnable(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectBillingLabCredit(params: {
        project: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    projectBillingTopUp(params: {
        project: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    projectDeprecationsList(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectFreeAllowanceGet(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentPoliciesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentPoliciesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    agentPoliciesDelete(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentPoliciesGet(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentPoliciesUpdate(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    agentPoliciesListVersions(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentPoliciesGetVersion(params: {
        project: string;
        location: string;
        policy: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentPoliciesDisable(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentPoliciesEnable(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentPoliciesRollback(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    agentPoliciesListForbiddenActions(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentPoliciesSchema(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    agentPoliciesTest(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    agentPoliciesValidate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiAgentApprovalInboxList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentEvaluationSetsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentEvaluationSetsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiAgentEvaluationSetsDelete(params: {
        project: string;
        location: string;
        set: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentEvaluationSetsGet(params: {
        project: string;
        location: string;
        set: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentEvaluationSetsUpdate(params: {
        project: string;
        location: string;
        set: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiAgentEvaluationSetsEvaluate(params: {
        project: string;
        location: string;
        set: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiAgentEvaluationsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentEvaluationsDelete(params: {
        project: string;
        location: string;
        evaluation: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentEvaluationsGet(params: {
        project: string;
        location: string;
        evaluation: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentRunHistoryList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentToolServersList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentToolServersCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiAgentToolServersDelete(params: {
        project: string;
        location: string;
        server: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentToolServersGet(params: {
        project: string;
        location: string;
        server: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentToolServersUpdate(params: {
        project: string;
        location: string;
        server: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiAgentToolServersDiscover(params: {
        project: string;
        location: string;
        server: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiAgentsDelete(params: {
        project: string;
        location: string;
        agent: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentsGet(params: {
        project: string;
        location: string;
        agent: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentsUpdate(params: {
        project: string;
        location: string;
        agent: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiAgentRunsList(params: {
        project: string;
        location: string;
        agent: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentRunsDelete(params: {
        project: string;
        location: string;
        agent: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentRunsGet(params: {
        project: string;
        location: string;
        agent: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentApprovalsList(params: {
        project: string;
        location: string;
        agent: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentApprovalsGet(params: {
        project: string;
        location: string;
        agent: string;
        run: string;
        step: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentApprovalsAccept(params: {
        project: string;
        location: string;
        agent: string;
        run: string;
        step: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiAgentApprovalsRefuse(params: {
        project: string;
        location: string;
        agent: string;
        run: string;
        step: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiAgentRunsListSteps(params: {
        project: string;
        location: string;
        agent: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentRunsStop(params: {
        project: string;
        location: string;
        agent: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentsListVersions(params: {
        project: string;
        location: string;
        agent: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentsGetVersion(params: {
        project: string;
        location: string;
        agent: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentsRollback(params: {
        project: string;
        location: string;
        agent: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiAgentsRun(params: {
        project: string;
        location: string;
        agent: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiAgentsListTools(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiAgentsValidate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiBatchJobsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiBatchJobsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiBatchJobsDelete(params: {
        project: string;
        location: string;
        aiBatchJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiBatchJobsGet(params: {
        project: string;
        location: string;
        aiBatchJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiBatchJobsListItems(params: {
        project: string;
        location: string;
        aiBatchJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiBatchJobsCancel(params: {
        project: string;
        location: string;
        aiBatchJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiPlacementsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiPlacementsGet(params: {
        project: string;
        location: string;
        aiPlacement: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiPlacementsVerify(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiTasksList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiTasksRun(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    alertIncidentsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    alertIncidentsGet(params: {
        project: string;
        location: string;
        alertIncident: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    alertIncidentsAcknowledge(params: {
        project: string;
        location: string;
        alertIncident: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    alertRulesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    alertRulesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    alertRulesDelete(params: {
        project: string;
        location: string;
        alertRule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    alertRulesGet(params: {
        project: string;
        location: string;
        alertRule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    alertRulesUpdate(params: {
        project: string;
        location: string;
        alertRule: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    alertRuleExplainExplain(params: {
        project: string;
        location: string;
        alertRule: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    alertRuleMuteMute(params: {
        project: string;
        location: string;
        alertRule: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    alertRuleLifecycleTestNotification(params: {
        project: string;
        location: string;
        alertRule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    alertRuleLifecycleUndelete(params: {
        project: string;
        location: string;
        alertRule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    alertRuleMuteUnmute(params: {
        project: string;
        location: string;
        alertRule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apiConsumersList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apiConsumersCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apiConsumersDelete(params: {
        project: string;
        location: string;
        apiConsumer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apiConsumersGet(params: {
        project: string;
        location: string;
        apiConsumer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apiConsumersUpdate(params: {
        project: string;
        location: string;
        apiConsumer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apiConsumersExplain(params: {
        project: string;
        location: string;
        apiConsumer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apiConsumersUsage(params: {
        project: string;
        location: string;
        apiConsumer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apiKeysList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apiKeysDelete(params: {
        project: string;
        location: string;
        apiKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apiKeysGet(params: {
        project: string;
        location: string;
        apiKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apiKeysUpdate(params: {
        project: string;
        location: string;
        apiKey: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apiKeysExplain(params: {
        project: string;
        location: string;
        apiKey: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apiKeysRevoke(params: {
        project: string;
        location: string;
        apiKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apiKeysIssue(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apiPlansList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apiPlansCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apiPlansDelete(params: {
        project: string;
        location: string;
        apiPlan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apiPlansGet(params: {
        project: string;
        location: string;
        apiPlan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apiPlansUpdate(params: {
        project: string;
        location: string;
        apiPlan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apiPlansExplain(params: {
        project: string;
        location: string;
        apiPlan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apisList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apisCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apisDelete(params: {
        project: string;
        location: string;
        api: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apisGet(params: {
        project: string;
        location: string;
        api: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    apisUpdate(params: {
        project: string;
        location: string;
        api: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apisExplain(params: {
        project: string;
        location: string;
        api: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apisExportOpenApi(params: {
        project: string;
        location: string;
        api: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apisTestRequest(params: {
        project: string;
        location: string;
        api: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    apisImportOpenApi(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    applicationLoadBalancersList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    applicationLoadBalancersCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    applicationLoadBalancersDelete(params: {
        project: string;
        location: string;
        applicationLoadBalancer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    applicationLoadBalancersGet(params: {
        project: string;
        location: string;
        applicationLoadBalancer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    applicationLoadBalancersUpdate(params: {
        project: string;
        location: string;
        applicationLoadBalancer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    applicationLoadBalancersExplain(params: {
        project: string;
        location: string;
        applicationLoadBalancer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    applicationLoadBalancersTestRequest(params: {
        project: string;
        location: string;
        applicationLoadBalancer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    workflowApprovalsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowApprovalsGet(params: {
        project: string;
        location: string;
        approval: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowApprovalsAnswer(params: {
        project: string;
        location: string;
        approval: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    containerAppsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    containerAppsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    containerAppsDelete(params: {
        project: string;
        location: string;
        app: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    containerAppsGet(params: {
        project: string;
        location: string;
        app: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    containerAppsUpdate(params: {
        project: string;
        location: string;
        app: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    containerAppEventsList(params: {
        project: string;
        location: string;
        app: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    containerAppInstancesList(params: {
        project: string;
        location: string;
        app: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    containerAppInstancesExec(params: {
        project: string;
        location: string;
        app: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    containerAppLifecycleDeployRevision(params: {
        project: string;
        location: string;
        app: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    containerAppExplainExplain(params: {
        project: string;
        location: string;
        app: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    containerAppLifecycleRollback(params: {
        project: string;
        location: string;
        app: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    containerAppLifecycleSetTraffic(params: {
        project: string;
        location: string;
        app: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    containerAppLifecycleUndelete(params: {
        project: string;
        location: string;
        app: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aspireEnvironmentsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aspireEnvironmentsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aspireEnvironmentsDelete(params: {
        project: string;
        location: string;
        aspireEnvironment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aspireEnvironmentsGet(params: {
        project: string;
        location: string;
        aspireEnvironment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    auditEventsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    auditEventsVerifyChain(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    availabilitySetsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    availabilitySetsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    availabilitySetsDelete(params: {
        project: string;
        location: string;
        availabilitySet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    availabilitySetsGet(params: {
        project: string;
        location: string;
        availabilitySet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    availabilitySetsUpdate(params: {
        project: string;
        location: string;
        availabilitySet: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    availabilitySetsListInstances(params: {
        project: string;
        location: string;
        availabilitySet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupDeletionReceiptsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupPlansList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupPlansCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    backupPlansDelete(params: {
        project: string;
        location: string;
        backupPlan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupPlansGet(params: {
        project: string;
        location: string;
        backupPlan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupPlansUpdate(params: {
        project: string;
        location: string;
        backupPlan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    backupPlansExplain(params: {
        project: string;
        location: string;
        backupPlan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    backupPlansRunNow(params: {
        project: string;
        location: string;
        backupPlan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    backupReportsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupReportsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupReportsGet(params: {
        project: string;
        location: string;
        report: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupReportsDownload(params: {
        project: string;
        location: string;
        report: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupsDelete(params: {
        project: string;
        location: string;
        backup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupsGet(params: {
        project: string;
        location: string;
        backup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupsExplain(params: {
        project: string;
        location: string;
        backup: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    backupsRestore(params: {
        project: string;
        location: string;
        backup: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    batchJobsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    batchJobsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    batchJobsDelete(params: {
        project: string;
        location: string;
        batchJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    batchJobsGet(params: {
        project: string;
        location: string;
        batchJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    batchJobsListTasks(params: {
        project: string;
        location: string;
        batchJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    batchJobsGetTask(params: {
        project: string;
        location: string;
        batchJob: string;
        task: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    batchJobsGetTaskLogs(params: {
        project: string;
        location: string;
        batchJob: string;
        task: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    batchJobsCancel(params: {
        project: string;
        location: string;
        batchJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    batchPoolsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    batchPoolsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    batchPoolsDelete(params: {
        project: string;
        location: string;
        batchPool: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    batchPoolsGet(params: {
        project: string;
        location: string;
        batchPool: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    batchPoolsUpdate(params: {
        project: string;
        location: string;
        batchPool: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    batchPoolsListNodes(params: {
        project: string;
        location: string;
        batchPool: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    batchPoolsResize(params: {
        project: string;
        location: string;
        batchPool: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    projectBlueprintsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectBlueprintsDeploy(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    projectBlueprintsExport(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    projectBlueprintsHistory(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectBlueprintsPlan(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    brokersList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    brokersCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    brokersDelete(params: {
        project: string;
        location: string;
        broker: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    brokersGet(params: {
        project: string;
        location: string;
        broker: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    brokersExplain(params: {
        project: string;
        location: string;
        broker: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    brokersIssueCredentials(params: {
        project: string;
        location: string;
        broker: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    bucketsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    bucketsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    bucketsDelete(params: {
        project: string;
        location: string;
        bucket: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    bucketsGet(params: {
        project: string;
        location: string;
        bucket: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    bucketsUpdate(params: {
        project: string;
        location: string;
        bucket: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    bucketExplainExplain(params: {
        project: string;
        location: string;
        bucket: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    bucketLifecycleUndelete(params: {
        project: string;
        location: string;
        bucket: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    buildsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    buildsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    buildsDelete(params: {
        project: string;
        location: string;
        build: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    buildsGet(params: {
        project: string;
        location: string;
        build: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    buildsUpdate(params: {
        project: string;
        location: string;
        build: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    buildsCancel(params: {
        project: string;
        location: string;
        build: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    buildExplainExplain(params: {
        project: string;
        location: string;
        build: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    buildsUndelete(params: {
        project: string;
        location: string;
        build: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cachePurgesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cachePurgesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cachePurgesGet(params: {
        project: string;
        location: string;
        cachePurge: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cacheRulesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cacheRulesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cacheRulesDelete(params: {
        project: string;
        location: string;
        cacheRule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cacheRulesGet(params: {
        project: string;
        location: string;
        cacheRule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cacheRulesUpdate(params: {
        project: string;
        location: string;
        cacheRule: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cacheRulesHosts(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    canaryReleasesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    canaryReleasesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    canaryReleasesGet(params: {
        project: string;
        location: string;
        canaryRelease: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    canaryReleaseEventsList(params: {
        project: string;
        location: string;
        canaryRelease: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    canaryReleasesApproveStep(params: {
        project: string;
        location: string;
        canaryRelease: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    canaryReleasesCancel(params: {
        project: string;
        location: string;
        canaryRelease: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    canaryReleasesPause(params: {
        project: string;
        location: string;
        canaryRelease: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    canaryReleasesPromote(params: {
        project: string;
        location: string;
        canaryRelease: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    canaryReleasesResume(params: {
        project: string;
        location: string;
        canaryRelease: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    canaryReleasesRollback(params: {
        project: string;
        location: string;
        canaryRelease: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    canaryReleasesPlan(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    certificateAuthoritiesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    certificateAuthoritiesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    certificateAuthoritiesDelete(params: {
        project: string;
        location: string;
        certificateAuthority: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    certificateAuthoritiesGet(params: {
        project: string;
        location: string;
        certificateAuthority: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    certificateAuthoritiesUpdate(params: {
        project: string;
        location: string;
        certificateAuthority: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    certificateAuthorityRevocationGet(params: {
        project: string;
        location: string;
        certificateAuthority: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    certificateAuthorityExplainExplain(params: {
        project: string;
        location: string;
        certificateAuthority: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    certificateAuthorityLifecycleUndelete(params: {
        project: string;
        location: string;
        certificateAuthority: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    certificatesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    certificatesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    certificatesDelete(params: {
        project: string;
        location: string;
        certificate: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    certificatesGet(params: {
        project: string;
        location: string;
        certificate: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    certificatesUpdate(params: {
        project: string;
        location: string;
        certificate: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    certificateExplainExplain(params: {
        project: string;
        location: string;
        certificate: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    certificateLifecycleUndelete(params: {
        project: string;
        location: string;
        certificate: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosExperimentsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosExperimentsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    chaosExperimentsDelete(params: {
        project: string;
        location: string;
        experiment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosExperimentsGet(params: {
        project: string;
        location: string;
        experiment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosExperimentsUpdate(params: {
        project: string;
        location: string;
        experiment: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    chaosRunsList(params: {
        project: string;
        location: string;
        experiment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosRunsGet(params: {
        project: string;
        location: string;
        experiment: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosRunsEvents(params: {
        project: string;
        location: string;
        experiment: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosRunsExport(params: {
        project: string;
        location: string;
        experiment: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosRunsRetryRestore(params: {
        project: string;
        location: string;
        experiment: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosRunsStop(params: {
        project: string;
        location: string;
        experiment: string;
        run: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    chaosExperimentsApprove(params: {
        project: string;
        location: string;
        experiment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosExperimentsDryRun(params: {
        project: string;
        location: string;
        experiment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosExperimentsStart(params: {
        project: string;
        location: string;
        experiment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosExperimentsValidate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    chaosFaultKindsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosSettingsGet(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    chaosSettingsEngageKillSwitch(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    chaosSettingsReleaseKillSwitch(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    clickHouseInstancesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    clickHouseInstancesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    clickHouseInstancesDelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    clickHouseInstancesGet(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    clickHouseInstancesUpdate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    clickHouseInstanceBackupsList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    clickHouseInstanceBackupsCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    clickHouseInstanceBackupsGet(params: {
        project: string;
        location: string;
        instance: string;
        backup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    clickHouseInstancesExplain(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    clickHouseInstancesIssueCredentials(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    clickHouseInstancesRestore(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    clickHouseInstancesUndelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    codeModeActionsExecute(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    configSetsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    configSetsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    configSetsDelete(params: {
        project: string;
        location: string;
        configSet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    configSetsGet(params: {
        project: string;
        location: string;
        configSet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    configSetsDeleteEntry(params: {
        project: string;
        location: string;
        configSet: string;
        entry: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    configSetsPutEntry(params: {
        project: string;
        location: string;
        configSet: string;
        entry: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    configReadKeysList(params: {
        project: string;
        location: string;
        configSet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    configReadKeysCreate(params: {
        project: string;
        location: string;
        configSet: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    configReadKeysDelete(params: {
        project: string;
        location: string;
        configSet: string;
        readKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    configSetsListVersions(params: {
        project: string;
        location: string;
        configSet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    configSetsGetVersion(params: {
        project: string;
        location: string;
        configSet: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    configSetsRollback(params: {
        project: string;
        location: string;
        configSet: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    configSetsValues(params: {
        project: string;
        location: string;
        configSet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectCostsQuery(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectCostsAnomalies(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectCostsExport(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectCostsForecast(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectCostsRecommendations(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    customDomainsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    customDomainsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    customDomainsDelete(params: {
        project: string;
        location: string;
        customDomain: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    customDomainsGet(params: {
        project: string;
        location: string;
        customDomain: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    customDomainsUpdate(params: {
        project: string;
        location: string;
        customDomain: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mailAliasesList(params: {
        project: string;
        location: string;
        customDomain: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mailAliasesCreate(params: {
        project: string;
        location: string;
        customDomain: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mailAliasesDelete(params: {
        project: string;
        location: string;
        customDomain: string;
        mailAlias: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mailAliasesGet(params: {
        project: string;
        location: string;
        customDomain: string;
        mailAlias: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mailAliasesUpdate(params: {
        project: string;
        location: string;
        customDomain: string;
        mailAlias: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mailAliasesExplain(params: {
        project: string;
        location: string;
        customDomain: string;
        mailAlias: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mailAliasesUndelete(params: {
        project: string;
        location: string;
        customDomain: string;
        mailAlias: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mailboxesList(params: {
        project: string;
        location: string;
        customDomain: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mailboxesCreate(params: {
        project: string;
        location: string;
        customDomain: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mailboxesDelete(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mailboxesGet(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mailboxesUpdate(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mailboxesCreateWebmailSession(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mailboxesEnrollPasskey(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mailboxesExplain(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mailboxesIssueAppPassword(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mailboxesPurgeWithReceipt(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mailboxesReadCredential(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mailboxesResetPasskeys(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mailboxesRestore(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mailboxesRevokeAppPassword(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mailboxesUndelete(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mailboxesWebmailChallenge(params: {
        project: string;
        location: string;
        customDomain: string;
        mailbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    customDomainExplainExplain(params: {
        project: string;
        location: string;
        customDomain: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    customDomainActionsUndelete(params: {
        project: string;
        location: string;
        customDomain: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    customDomainActionsVerify(params: {
        project: string;
        location: string;
        customDomain: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dashboardsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dashboardsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    dashboardsDelete(params: {
        project: string;
        location: string;
        dashboard: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dashboardsGet(params: {
        project: string;
        location: string;
        dashboard: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dashboardsUpdate(params: {
        project: string;
        location: string;
        dashboard: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    lakeTileResultsList(params: {
        project: string;
        location: string;
        dashboard: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dashboardExplainExplain(params: {
        project: string;
        location: string;
        dashboard: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    deployAdmissionsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deployAdmissionsGet(params: {
        project: string;
        location: string;
        admission: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deployOverridesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deployOverridesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    deployOverridesRevoke(params: {
        project: string;
        location: string;
        deployOverride: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deployPoliciesGet(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deployPoliciesUpdate(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    deployPolicyVersionsList(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deployPolicyVersionsGet(params: {
        project: string;
        location: string;
        policy: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deployPoliciesEvaluate(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    deploymentStacksList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deploymentStacksDelete(params: {
        project: string;
        location: string;
        stack: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deploymentStacksGet(params: {
        project: string;
        location: string;
        stack: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deploymentStacksHistory(params: {
        project: string;
        location: string;
        stack: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deploymentStacksApply(params: {
        project: string;
        location: string;
        stack: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    deploymentStacksCheckDrift(params: {
        project: string;
        location: string;
        stack: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deploymentStacksExplain(params: {
        project: string;
        location: string;
        stack: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    deploymentStacksPlan(params: {
        project: string;
        location: string;
        stack: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    devEnvironmentsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devEnvironmentsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    devEnvironmentsDelete(params: {
        project: string;
        location: string;
        devEnvironment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devEnvironmentsGet(params: {
        project: string;
        location: string;
        devEnvironment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devEnvironmentsUpdate(params: {
        project: string;
        location: string;
        devEnvironment: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    devEnvironmentPortsList(params: {
        project: string;
        location: string;
        devEnvironment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devEnvironmentPortsAdd(params: {
        project: string;
        location: string;
        devEnvironment: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    devEnvironmentPortsRemove(params: {
        project: string;
        location: string;
        devEnvironment: string;
        port: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devEnvironmentSessionsRepositoryStatus(params: {
        project: string;
        location: string;
        devEnvironment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devEnvironmentSessionsCloseSession(params: {
        project: string;
        location: string;
        devEnvironment: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    devEnvironmentsExplain(params: {
        project: string;
        location: string;
        devEnvironment: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    devEnvironmentSessionsOpenSession(params: {
        project: string;
        location: string;
        devEnvironment: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    devEnvironmentSessionsSessionChallenge(params: {
        project: string;
        location: string;
        devEnvironment: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    devEnvironmentsStart(params: {
        project: string;
        location: string;
        devEnvironment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devEnvironmentsStop(params: {
        project: string;
        location: string;
        devEnvironment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devEnvironmentsUndelete(params: {
        project: string;
        location: string;
        devEnvironment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devEnvironmentsExplainCollection(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    deviceRegistriesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deviceRegistriesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    deviceRegistriesDelete(params: {
        project: string;
        location: string;
        registry: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deviceRegistriesGet(params: {
        project: string;
        location: string;
        registry: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devicesList(params: {
        project: string;
        location: string;
        registry: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devicesCreate(params: {
        project: string;
        location: string;
        registry: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    devicesDelete(params: {
        project: string;
        location: string;
        registry: string;
        device: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devicesGet(params: {
        project: string;
        location: string;
        registry: string;
        device: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devicesDisable(params: {
        project: string;
        location: string;
        registry: string;
        device: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devicesEnable(params: {
        project: string;
        location: string;
        registry: string;
        device: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devicesExplain(params: {
        project: string;
        location: string;
        registry: string;
        device: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    devicesListTelemetry(params: {
        project: string;
        location: string;
        registry: string;
        device: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    devicesReportConfig(params: {
        project: string;
        location: string;
        registry: string;
        device: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    devicesSendCommand(params: {
        project: string;
        location: string;
        registry: string;
        device: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    devicesSetDesiredConfig(params: {
        project: string;
        location: string;
        registry: string;
        device: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    enrollmentGroupsList(params: {
        project: string;
        location: string;
        registry: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    enrollmentGroupsCreate(params: {
        project: string;
        location: string;
        registry: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    enrollmentGroupsDelete(params: {
        project: string;
        location: string;
        registry: string;
        enrollmentGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    enrollmentGroupsGet(params: {
        project: string;
        location: string;
        registry: string;
        enrollmentGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    enrollmentGroupsProvision(params: {
        project: string;
        location: string;
        registry: string;
        enrollmentGroup: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    deviceRoutesList(params: {
        project: string;
        location: string;
        registry: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deviceRoutesCreate(params: {
        project: string;
        location: string;
        registry: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    deviceRoutesDelete(params: {
        project: string;
        location: string;
        registry: string;
        route: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deviceRoutesGet(params: {
        project: string;
        location: string;
        registry: string;
        route: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    deviceRoutesExplain(params: {
        project: string;
        location: string;
        registry: string;
        route: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    deviceRegistriesExplain(params: {
        project: string;
        location: string;
        registry: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    discoveryJobsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    discoveryJobsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    discoveryJobsDelete(params: {
        project: string;
        location: string;
        discoveryJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    discoveryJobsGet(params: {
        project: string;
        location: string;
        discoveryJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    discoveryJobsUpdate(params: {
        project: string;
        location: string;
        discoveryJob: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    discoveryRunsList(params: {
        project: string;
        location: string;
        discoveryJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    discoveryRunsGet(params: {
        project: string;
        location: string;
        discoveryJob: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    discoveryRunsResults(params: {
        project: string;
        location: string;
        discoveryJob: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    discoveryJobsCancel(params: {
        project: string;
        location: string;
        discoveryJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    discoveryJobsRun(params: {
        project: string;
        location: string;
        discoveryJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    discoveryRollupsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    diskSnapshotsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    diskSnapshotsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    diskSnapshotsDelete(params: {
        project: string;
        location: string;
        snapshot: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    diskSnapshotsGet(params: {
        project: string;
        location: string;
        snapshot: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    diskSnapshotsUpdate(params: {
        project: string;
        location: string;
        snapshot: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    diskSnapshotsExplain(params: {
        project: string;
        location: string;
        snapshot: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    diskSnapshotsUndelete(params: {
        project: string;
        location: string;
        snapshot: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    disksList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    disksCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    disksDelete(params: {
        project: string;
        location: string;
        disk: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    disksGet(params: {
        project: string;
        location: string;
        disk: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    disksUpdate(params: {
        project: string;
        location: string;
        disk: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    disksAttach(params: {
        project: string;
        location: string;
        disk: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    disksDetach(params: {
        project: string;
        location: string;
        disk: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    disksExplain(params: {
        project: string;
        location: string;
        disk: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    disksSetPerformance(params: {
        project: string;
        location: string;
        disk: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    disksSnapshot(params: {
        project: string;
        location: string;
        disk: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    disksUndelete(params: {
        project: string;
        location: string;
        disk: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    disksImportDisk(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    dnsRecordsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dnsRecordsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    dnsRecordsDelete(params: {
        project: string;
        location: string;
        dnsRecord: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dnsRecordsGet(params: {
        project: string;
        location: string;
        dnsRecord: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dnsRecordsUpdate(params: {
        project: string;
        location: string;
        dnsRecord: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    dnsRecordExplainExplain(params: {
        project: string;
        location: string;
        dnsRecord: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    dnsZonesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dnsZonesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    dnsZonesDelete(params: {
        project: string;
        location: string;
        dnsZone: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dnsZonesGet(params: {
        project: string;
        location: string;
        dnsZone: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dnsZonesUpdate(params: {
        project: string;
        location: string;
        dnsZone: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    dnsZoneExplainExplain(params: {
        project: string;
        location: string;
        dnsZone: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    dnsZoneLifecycleUndelete(params: {
        project: string;
        location: string;
        dnsZone: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    documentDbInstancesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    documentDbInstancesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    documentDbInstancesDelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    documentDbInstancesGet(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    documentDbInstancesUpdate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    documentDbInstanceBackupsList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    documentDbInstanceBackupsCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    documentDbInstanceBackupsGet(params: {
        project: string;
        location: string;
        instance: string;
        backup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    documentDbInstancesExplain(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    documentDbInstancesIssueCredentials(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    documentDbInstancesRestore(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    documentDbInstancesUndelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    documentModelsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    documentModelsAnalyze(params: {
        project: string;
        location: string;
        documentModel: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    egressAddressesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    egressAddressesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    egressAddressesDelete(params: {
        project: string;
        location: string;
        egressAddress: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    egressAddressesGet(params: {
        project: string;
        location: string;
        egressAddress: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    egressAddressesUpdate(params: {
        project: string;
        location: string;
        egressAddress: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    egressAddressesExplain(params: {
        project: string;
        location: string;
        egressAddress: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    elasticSansList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    elasticSansCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    elasticSansDelete(params: {
        project: string;
        location: string;
        elasticSan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    elasticSansGet(params: {
        project: string;
        location: string;
        elasticSan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    elasticSansUpdate(params: {
        project: string;
        location: string;
        elasticSan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    elasticSansExplain(params: {
        project: string;
        location: string;
        elasticSan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    emailBindingsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    emailBindingsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    emailBindingsDelete(params: {
        project: string;
        location: string;
        emailBinding: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    emailBindingsGet(params: {
        project: string;
        location: string;
        emailBinding: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    emailBindingsUpdate(params: {
        project: string;
        location: string;
        emailBinding: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    emailBindingsExplain(params: {
        project: string;
        location: string;
        emailBinding: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    emailBindingsIssueSmtpCredential(params: {
        project: string;
        location: string;
        emailBinding: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    emailBindingsReadSmtpCredential(params: {
        project: string;
        location: string;
        emailBinding: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    emailBindingsRevokeSmtpCredential(params: {
        project: string;
        location: string;
        emailBinding: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    emailBindingsSend(params: {
        project: string;
        location: string;
        emailBinding: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    emailBindingsUndelete(params: {
        project: string;
        location: string;
        emailBinding: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    emailBindingsVerifyDomain(params: {
        project: string;
        location: string;
        emailBinding: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    environmentsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    environmentsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    environmentsDelete(params: {
        project: string;
        location: string;
        environment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    environmentsGet(params: {
        project: string;
        location: string;
        environment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    environmentsUpdate(params: {
        project: string;
        location: string;
        environment: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    environmentExplainExplain(params: {
        project: string;
        location: string;
        environment: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    environmentsUndelete(params: {
        project: string;
        location: string;
        environment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    errorGroupsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    errorGroupsGet(params: {
        project: string;
        location: string;
        errorGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    errorGroupsMute(params: {
        project: string;
        location: string;
        errorGroup: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    errorGroupsReopen(params: {
        project: string;
        location: string;
        errorGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    errorGroupsResolve(params: {
        project: string;
        location: string;
        errorGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    eventSubscriptionsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    eventSubscriptionsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    eventSubscriptionsDelete(params: {
        project: string;
        location: string;
        subscription: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    eventSubscriptionsGet(params: {
        project: string;
        location: string;
        subscription: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    eventSubscriptionsUpdate(params: {
        project: string;
        location: string;
        subscription: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    eventSubscriptionsExplain(params: {
        project: string;
        location: string;
        subscription: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    eventSubscriptionsListDeliveries(params: {
        project: string;
        location: string;
        subscription: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    eventSubscriptionsTestFilter(params: {
        project: string;
        location: string;
        subscription: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    eventSubscriptionsUndelete(params: {
        project: string;
        location: string;
        subscription: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlExperimentsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlExperimentsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mlExperimentsDelete(params: {
        project: string;
        location: string;
        experiment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlExperimentsGet(params: {
        project: string;
        location: string;
        experiment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlRunsList(params: {
        project: string;
        location: string;
        experiment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlRunsCreate(params: {
        project: string;
        location: string;
        experiment: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mlRunsDelete(params: {
        project: string;
        location: string;
        experiment: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlRunsGet(params: {
        project: string;
        location: string;
        experiment: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlRunsUpdate(params: {
        project: string;
        location: string;
        experiment: string;
        run: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mlRunsListArtefacts(params: {
        project: string;
        location: string;
        experiment: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlRunsRegisterArtefact(params: {
        project: string;
        location: string;
        experiment: string;
        run: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mlRunsMetricHistory(params: {
        project: string;
        location: string;
        experiment: string;
        run: string;
        metric: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlRunsLogBatch(params: {
        project: string;
        location: string;
        experiment: string;
        run: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mlRunsCompare(params: {
        project: string;
        location: string;
        experiment: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    externalTablesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    externalTablesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    externalTablesDelete(params: {
        project: string;
        location: string;
        externalTable: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    externalTablesGet(params: {
        project: string;
        location: string;
        externalTable: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    externalTablesUpdate(params: {
        project: string;
        location: string;
        externalTable: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    externalTablesInfer(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    fileSharesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    fileSharesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    fileSharesDelete(params: {
        project: string;
        location: string;
        fileShare: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    fileSharesGet(params: {
        project: string;
        location: string;
        fileShare: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    fileSharesUpdate(params: {
        project: string;
        location: string;
        fileShare: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    fileSharesListFiles(params: {
        project: string;
        location: string;
        fileShare: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    fileSharesExplain(params: {
        project: string;
        location: string;
        fileShare: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    fileSharesUndelete(params: {
        project: string;
        location: string;
        fileShare: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    findingsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    findingsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    findingsDelete(params: {
        project: string;
        location: string;
        finding: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    findingsGet(params: {
        project: string;
        location: string;
        finding: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    findingsMute(params: {
        project: string;
        location: string;
        finding: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    findingsReopen(params: {
        project: string;
        location: string;
        finding: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    findingsResolve(params: {
        project: string;
        location: string;
        finding: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    findingsUnmute(params: {
        project: string;
        location: string;
        finding: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    firewallPoliciesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    firewallPoliciesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    firewallPoliciesDelete(params: {
        project: string;
        location: string;
        firewallPolicy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    firewallPoliciesGet(params: {
        project: string;
        location: string;
        firewallPolicy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    firewallPoliciesUpdate(params: {
        project: string;
        location: string;
        firewallPolicy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    firewallPoliciesExplain(params: {
        project: string;
        location: string;
        firewallPolicy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    flagSetsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    flagSetsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    flagSetsDelete(params: {
        project: string;
        location: string;
        flagSet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    flagSetsGet(params: {
        project: string;
        location: string;
        flagSet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    flagSetsDeleteFlag(params: {
        project: string;
        location: string;
        flagSet: string;
        flag: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    flagSetsPutFlag(params: {
        project: string;
        location: string;
        flagSet: string;
        flag: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    ofrepEvaluateBulk(params: {
        project: string;
        location: string;
        flagSet: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    ofrepEvaluateOne(params: {
        project: string;
        location: string;
        flagSet: string;
        key: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    flagReadKeysList(params: {
        project: string;
        location: string;
        flagSet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    flagReadKeysCreate(params: {
        project: string;
        location: string;
        flagSet: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    flagReadKeysDelete(params: {
        project: string;
        location: string;
        flagSet: string;
        readKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    flagSetsListVersions(params: {
        project: string;
        location: string;
        flagSet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    flagSetsGetVersion(params: {
        project: string;
        location: string;
        flagSet: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    flagSetsConnection(params: {
        project: string;
        location: string;
        flagSet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    flagSetsEvaluate(params: {
        project: string;
        location: string;
        flagSet: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    flagSetsRollback(params: {
        project: string;
        location: string;
        flagSet: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    flowLogsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    flowLogsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    flowLogsDelete(params: {
        project: string;
        location: string;
        flowLog: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    flowLogsGet(params: {
        project: string;
        location: string;
        flowLog: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    flowLogsUpdate(params: {
        project: string;
        location: string;
        flowLog: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    flowLogsExplain(params: {
        project: string;
        location: string;
        flowLog: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    functionsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    functionsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    functionsDelete(params: {
        project: string;
        location: string;
        function: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    functionsGet(params: {
        project: string;
        location: string;
        function: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    functionsUpdate(params: {
        project: string;
        location: string;
        function: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    functionExplainExplain(params: {
        project: string;
        location: string;
        function: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    functionsUndelete(params: {
        project: string;
        location: string;
        function: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoriesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoriesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    gitRepositoriesDelete(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoriesGet(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoriesUpdate(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasBackupBundle(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    gitRepositoriesCommitFile(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasEnableWebhook(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoryExplainExplain(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasGetBlame(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasGetBlob(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasGetTree(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasIngestWebhook(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasIssueToken(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasListBranches(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasListCommits(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasListTags(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoriesPush(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasRestoreBundle(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasRevealWebhookSecret(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasRotateWebhookSecret(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoryExtrasSyncMirror(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    gitRepositoriesUndelete(params: {
        project: string;
        location: string;
        gitRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    governanceToolsCompliance(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    governanceRulesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    governanceRulesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    governanceRulesDelete(params: {
        project: string;
        location: string;
        rule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    governanceRulesGet(params: {
        project: string;
        location: string;
        rule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    governanceRulesUpdate(params: {
        project: string;
        location: string;
        rule: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    governanceRulesAudit(params: {
        project: string;
        location: string;
        rule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    governanceRulesEnforce(params: {
        project: string;
        location: string;
        rule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    governanceToolsTest(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    governanceToolsValidate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    governanceToolsGetSchema(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    governanceToolsListTemplates(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    graphDbInstancesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    graphDbInstancesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    graphDbInstancesDelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    graphDbInstancesGet(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    graphDbInstancesUpdate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    graphDbInstanceBackupsList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    graphDbInstanceBackupsCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    graphDbInstanceBackupsGet(params: {
        project: string;
        location: string;
        instance: string;
        backup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    graphDbInstanceGraphsList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    graphDbInstanceGraphsCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    graphDbInstanceGraphsDelete(params: {
        project: string;
        location: string;
        instance: string;
        graph: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    graphDbInstanceGraphsGet(params: {
        project: string;
        location: string;
        instance: string;
        graph: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    graphDbInstanceGraphsQuery(params: {
        project: string;
        location: string;
        instance: string;
        graph: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    graphDbInstancesExplain(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    graphDbInstancesIssueCredentials(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    graphDbInstancesRestore(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    graphDbInstancesUndelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    hostingPlansList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    hostingPlansCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    hostingPlansDelete(params: {
        project: string;
        location: string;
        hostingPlan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    hostingPlansGet(params: {
        project: string;
        location: string;
        hostingPlan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    hostingPlansUpdate(params: {
        project: string;
        location: string;
        hostingPlan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    hostingPlanExplainExplain(params: {
        project: string;
        location: string;
        hostingPlan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    hostingPlansUndelete(params: {
        project: string;
        location: string;
        hostingPlan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    hubConnectionsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    hubConnectionsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    hubConnectionsDelete(params: {
        project: string;
        location: string;
        hubConnection: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    hubConnectionsGet(params: {
        project: string;
        location: string;
        hubConnection: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    hubConnectionsUpdate(params: {
        project: string;
        location: string;
        hubConnection: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    hubConnectionsEffectiveRoutes(params: {
        project: string;
        location: string;
        hubConnection: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    hubConnectionsExplain(params: {
        project: string;
        location: string;
        hubConnection: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    hubConnectionsRouteLookup(params: {
        project: string;
        location: string;
        hubConnection: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    hubLinksList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    hubLinksCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    hubLinksDelete(params: {
        project: string;
        location: string;
        hubLink: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    hubLinksGet(params: {
        project: string;
        location: string;
        hubLink: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    hubLinksUpdate(params: {
        project: string;
        location: string;
        hubLink: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    hubLinksEffectiveRoutes(params: {
        project: string;
        location: string;
        hubLink: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    hubLinksExplain(params: {
        project: string;
        location: string;
        hubLink: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    hubLinksRouteLookup(params: {
        project: string;
        location: string;
        hubLink: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    imageBuildsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    imageBuildsGet(params: {
        project: string;
        location: string;
        build: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    imageBuildsCancel(params: {
        project: string;
        location: string;
        build: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    imagePipelinesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    imagePipelinesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    imagePipelinesDelete(params: {
        project: string;
        location: string;
        imagePipeline: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    imagePipelinesGet(params: {
        project: string;
        location: string;
        imagePipeline: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    imagePipelinesUpdate(params: {
        project: string;
        location: string;
        imagePipeline: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    imageVersionsList(params: {
        project: string;
        location: string;
        imagePipeline: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    imageVersionsDelete(params: {
        project: string;
        location: string;
        imagePipeline: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    imageVersionsGet(params: {
        project: string;
        location: string;
        imagePipeline: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    imageVersionsDeprecate(params: {
        project: string;
        location: string;
        imagePipeline: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    imageVersionsUndeprecate(params: {
        project: string;
        location: string;
        imagePipeline: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    imagePipelinesExplain(params: {
        project: string;
        location: string;
        imagePipeline: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    imagePipelinesRun(params: {
        project: string;
        location: string;
        imagePipeline: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    imageGalleryList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    inferenceEndpointsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    inferenceEndpointsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    inferenceEndpointsDelete(params: {
        project: string;
        location: string;
        inferenceEndpoint: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    inferenceEndpointsGet(params: {
        project: string;
        location: string;
        inferenceEndpoint: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    inferenceEndpointsUpdate(params: {
        project: string;
        location: string;
        inferenceEndpoint: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    inferenceEndpointsExplain(params: {
        project: string;
        location: string;
        inferenceEndpoint: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    inferenceEndpointsInvoke(params: {
        project: string;
        location: string;
        inferenceEndpoint: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    inferenceEndpointsUndelete(params: {
        project: string;
        location: string;
        inferenceEndpoint: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    inferenceEndpointsUsage(params: {
        project: string;
        location: string;
        inferenceEndpoint: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    inferenceEndpointsExplainCollection(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    inferenceRoutersList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    inferenceRoutersCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    inferenceRoutersDelete(params: {
        project: string;
        location: string;
        inferenceRouter: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    inferenceRoutersGet(params: {
        project: string;
        location: string;
        inferenceRouter: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    inferenceRoutersUpdate(params: {
        project: string;
        location: string;
        inferenceRouter: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    inferenceRoutersExplain(params: {
        project: string;
        location: string;
        inferenceRouter: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    inferenceRoutersRoute(params: {
        project: string;
        location: string;
        inferenceRouter: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    inferenceRoutersUndelete(params: {
        project: string;
        location: string;
        inferenceRouter: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    inferenceRoutersExplainCollection(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    locationInfrastructuresGet(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ingressRoutesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ingressRoutesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    ingressRoutesDelete(params: {
        project: string;
        location: string;
        ingressRoute: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ingressRoutesGet(params: {
        project: string;
        location: string;
        ingressRoute: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ingressRoutesUpdate(params: {
        project: string;
        location: string;
        ingressRoute: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    ingressRouteExplainExplain(params: {
        project: string;
        location: string;
        ingressRoute: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    ingressRouteCachePurgeCache(params: {
        project: string;
        location: string;
        ingressRoute: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ingressRouteLifecycleUndelete(params: {
        project: string;
        location: string;
        ingressRoute: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceTemplatesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceTemplatesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instanceTemplatesDelete(params: {
        project: string;
        location: string;
        instanceTemplate: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceTemplatesGet(params: {
        project: string;
        location: string;
        instanceTemplate: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceTemplatesUpdate(params: {
        project: string;
        location: string;
        instanceTemplate: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instancesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instancesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instancesDelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instancesGet(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instancesUpdate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instanceCommandsListRuns(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceCommandsGetRun(params: {
        project: string;
        location: string;
        instance: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceCommandsCancelRun(params: {
        project: string;
        location: string;
        instance: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceConsoleListSessions(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceEventsList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceGuestGetGuest(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceIdentitiesGet(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instancePowerPowerStats(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceRestorePointsList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceRestorePointsGet(params: {
        project: string;
        location: string;
        instance: string;
        restorePoint: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceGuestSerialLog(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceSshGetCa(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceConsoleCloseSession(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instanceGuestCloseGuestSession(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instancePowerEnterRescue(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instancePowerExitRescue(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instanceExplainExplain(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instanceConsoleInputSession(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instanceConsoleOpenSession(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instanceGuestReadGuest(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instancePowerRestart(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceRestorePointsRollback(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instanceCommandsRunCommand(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instanceSshSignKey(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instanceRestorePointsSnapshot(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    instanceLifecycleStart(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceLifecycleStop(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceConsoleStreamSession(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instanceLifecycleUndelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    instancesRestore(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    issuedCertificatesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    issuedCertificatesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    issuedCertificatesGet(params: {
        project: string;
        location: string;
        issuedCertificate: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    issuedCertificateExplainExplain(params: {
        project: string;
        location: string;
        issuedCertificate: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    issuedCertificateActionsRevoke(params: {
        project: string;
        location: string;
        issuedCertificate: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    jobsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    jobsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    jobsDelete(params: {
        project: string;
        location: string;
        job: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    jobsGet(params: {
        project: string;
        location: string;
        job: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    jobsUpdate(params: {
        project: string;
        location: string;
        job: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    jobLifecycleCancel(params: {
        project: string;
        location: string;
        job: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    jobExplainExplain(params: {
        project: string;
        location: string;
        job: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    jobLifecycleRequeue(params: {
        project: string;
        location: string;
        job: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    jobLifecycleResume(params: {
        project: string;
        location: string;
        job: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    jobLifecycleSuspend(params: {
        project: string;
        location: string;
        job: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    jobLifecycleUndelete(params: {
        project: string;
        location: string;
        job: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    keyRingsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    keyRingsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    keyRingsGet(params: {
        project: string;
        location: string;
        keyRing: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cryptoKeysList(params: {
        project: string;
        location: string;
        keyRing: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cryptoKeysCreate(params: {
        project: string;
        location: string;
        keyRing: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cryptoKeyLifecycleDelete(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cryptoKeysGet(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cryptoKeysUpdate(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cryptoKeyVersionsList(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cryptoKeyVersionsCreate(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cryptoKeyVersionsGet(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cryptoKeyVersionsCancelDestroy(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cryptoKeyVersionsDestroy(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cryptoKeyVersionsDisable(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cryptoKeyVersionsEnable(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cryptoKeysDecrypt(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cryptoKeysEncrypt(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cryptoKeyImportImportVersion(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cryptoKeyLifecyclePurge(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cryptoKeyLifecycleRotate(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cryptoKeyLifecycleUndelete(params: {
        project: string;
        location: string;
        keyRing: string;
        cryptoKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    importJobsList(params: {
        project: string;
        location: string;
        keyRing: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    importJobsCreate(params: {
        project: string;
        location: string;
        keyRing: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    importJobsGet(params: {
        project: string;
        location: string;
        keyRing: string;
        importJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    kubernetesClustersList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    kubernetesClustersCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    kubernetesClustersDelete(params: {
        project: string;
        location: string;
        kubernetesCluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    kubernetesClustersGet(params: {
        project: string;
        location: string;
        kubernetesCluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    governanceToolsPreviewLabelFixes(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    projectLabelsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    lakeExportsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    lakeExportsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    lakeExportsGet(params: {
        project: string;
        location: string;
        lakeExport: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    lakePipelinesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    lakePipelinesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    lakePipelinesDelete(params: {
        project: string;
        location: string;
        lakePipeline: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    lakePipelinesGet(params: {
        project: string;
        location: string;
        lakePipeline: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    lakePipelinesUpdate(params: {
        project: string;
        location: string;
        lakePipeline: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    lakePipelineRunsList(params: {
        project: string;
        location: string;
        lakePipeline: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    lakePipelineRunsGet(params: {
        project: string;
        location: string;
        lakePipeline: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    lakePipelinesRun(params: {
        project: string;
        location: string;
        lakePipeline: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    lakeQueryRun(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    lakeQueryHistoryList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    languageOperationsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    languageOperationsRun(params: {
        project: string;
        location: string;
        languageOperation: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    ledgerKeysGet(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ledgersList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ledgersCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    ledgersDelete(params: {
        project: string;
        location: string;
        ledger: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ledgersGet(params: {
        project: string;
        location: string;
        ledger: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ledgerEntriesList(params: {
        project: string;
        location: string;
        ledger: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ledgerEntriesAppend(params: {
        project: string;
        location: string;
        ledger: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    ledgerEntriesGet(params: {
        project: string;
        location: string;
        ledger: string;
        seq: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ledgersConsistency(params: {
        project: string;
        location: string;
        ledger: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ledgersHead(params: {
        project: string;
        location: string;
        ledger: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ledgersVerify(params: {
        project: string;
        location: string;
        ledger: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    loadBalancersList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    loadBalancersCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    loadBalancersDelete(params: {
        project: string;
        location: string;
        loadBalancer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    loadBalancersGet(params: {
        project: string;
        location: string;
        loadBalancer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    loadBalancersUpdate(params: {
        project: string;
        location: string;
        loadBalancer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    loadBalancersExplain(params: {
        project: string;
        location: string;
        loadBalancer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    loadTestsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    loadTestsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    loadTestsDelete(params: {
        project: string;
        location: string;
        loadTest: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    loadTestsGet(params: {
        project: string;
        location: string;
        loadTest: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    loadTestsUpdate(params: {
        project: string;
        location: string;
        loadTest: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    loadTestRunsList(params: {
        project: string;
        location: string;
        loadTest: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    loadTestRunsGet(params: {
        project: string;
        location: string;
        loadTest: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    loadTestRunsCancel(params: {
        project: string;
        location: string;
        loadTest: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    loadTestRunsCompare(params: {
        project: string;
        location: string;
        loadTest: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    loadTestsRun(params: {
        project: string;
        location: string;
        loadTest: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    loadTestsLimits(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    loadTestsValidate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    localAllowancesGet(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    locksList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    locksCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    locksDelete(params: {
        project: string;
        location: string;
        lock: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    locksGet(params: {
        project: string;
        location: string;
        lock: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    logAnalyticsRun(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    logExportsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    logExportsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    logExportsGet(params: {
        project: string;
        location: string;
        logExport: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    logQueryAlertsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    logQueryAlertsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    logQueryAlertsDelete(params: {
        project: string;
        location: string;
        logQueryAlert: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    logQueryAlertsGet(params: {
        project: string;
        location: string;
        logQueryAlert: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    logQueryAlertsUpdate(params: {
        project: string;
        location: string;
        logQueryAlert: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    logQueryAlertsEvaluate(params: {
        project: string;
        location: string;
        logQueryAlert: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    logQueryHistoryList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    telemetryLogsIngest(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    telemetryLogsQuery(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    telemetryLogsTail(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstancesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstancesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mariaDbInstancesDelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstancesGet(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstancesUpdate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mariaDbInstanceBackupsList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstanceBackupsCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mariaDbInstanceBackupsGet(params: {
        project: string;
        location: string;
        instance: string;
        backup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstanceDatabasesList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstanceDatabasesCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mariaDbInstanceDatabasesDelete(params: {
        project: string;
        location: string;
        instance: string;
        database: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstanceDatabasesGet(params: {
        project: string;
        location: string;
        instance: string;
        database: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstanceUsersList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstanceUsersCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mariaDbInstanceUsersDelete(params: {
        project: string;
        location: string;
        instance: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstanceUsersGet(params: {
        project: string;
        location: string;
        instance: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstanceUsersUpdate(params: {
        project: string;
        location: string;
        instance: string;
        user: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mariaDbInstanceUsersRotatePassword(params: {
        project: string;
        location: string;
        instance: string;
        user: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mariaDbInstancesExplain(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mariaDbInstancesGetStats(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstancesIssueCredentials(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mariaDbInstancesKillProcess(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mariaDbInstancesListLogs(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstancesListParameters(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstancesListProcesses(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstancesListServers(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mariaDbInstancesRestore(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mariaDbInstancesUndelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mediaJobsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mediaJobsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mediaJobsDelete(params: {
        project: string;
        location: string;
        mediaJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mediaJobsGet(params: {
        project: string;
        location: string;
        mediaJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mediaJobsCancel(params: {
        project: string;
        location: string;
        mediaJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mediaJobsRetry(params: {
        project: string;
        location: string;
        mediaJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mediaJobsLimits(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mediaPresetsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mediaPresetsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mediaPresetsDelete(params: {
        project: string;
        location: string;
        mediaPreset: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mediaPresetsGet(params: {
        project: string;
        location: string;
        mediaPreset: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mediaPresetsUpdate(params: {
        project: string;
        location: string;
        mediaPreset: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    telemetryMetricsQuery(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    telemetryMetricsQueryRange(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    migrationProjectsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    migrationProjectsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    migrationProjectsDelete(params: {
        project: string;
        location: string;
        migrationProject: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    migrationProjectsGet(params: {
        project: string;
        location: string;
        migrationProject: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    migrationProjectsUpdate(params: {
        project: string;
        location: string;
        migrationProject: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    migrationProjectsProgress(params: {
        project: string;
        location: string;
        migrationProject: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    migrationProjectsAssess(params: {
        project: string;
        location: string;
        migrationProject: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    migrationProjectsCancel(params: {
        project: string;
        location: string;
        migrationProject: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    migrationProjectsCutOver(params: {
        project: string;
        location: string;
        migrationProject: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    migrationProjectsExplain(params: {
        project: string;
        location: string;
        migrationProject: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    migrationProjectsStart(params: {
        project: string;
        location: string;
        migrationProject: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiModelsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiModelsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiModelsDelete(params: {
        project: string;
        location: string;
        aiModel: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiModelsGet(params: {
        project: string;
        location: string;
        aiModel: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiModelsUpdate(params: {
        project: string;
        location: string;
        aiModel: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiModelsExplain(params: {
        project: string;
        location: string;
        aiModel: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    aiModelsUndelete(params: {
        project: string;
        location: string;
        aiModel: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    aiModelsExplainCollection(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mySqlInstancesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstancesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mySqlInstancesDelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstancesGet(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstancesUpdate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mySqlInstanceBackupsList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstanceBackupsCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mySqlInstanceBackupsGet(params: {
        project: string;
        location: string;
        instance: string;
        backup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstanceDatabasesList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstanceDatabasesCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mySqlInstanceDatabasesDelete(params: {
        project: string;
        location: string;
        instance: string;
        database: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstanceDatabasesGet(params: {
        project: string;
        location: string;
        instance: string;
        database: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstanceUsersList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstanceUsersCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mySqlInstanceUsersDelete(params: {
        project: string;
        location: string;
        instance: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstanceUsersGet(params: {
        project: string;
        location: string;
        instance: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstanceUsersUpdate(params: {
        project: string;
        location: string;
        instance: string;
        user: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mySqlInstanceUsersRotatePassword(params: {
        project: string;
        location: string;
        instance: string;
        user: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mySqlInstancesExplain(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mySqlInstancesGetStats(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstancesIssueCredentials(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mySqlInstancesKillProcess(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mySqlInstancesListLogs(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstancesListParameters(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstancesListProcesses(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstancesListServers(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mySqlInstancesRestore(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mySqlInstancesUndelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    natGatewaysList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    natGatewaysCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    natGatewaysDelete(params: {
        project: string;
        location: string;
        natGateway: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    natGatewaysGet(params: {
        project: string;
        location: string;
        natGateway: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    natGatewaysUpdate(params: {
        project: string;
        location: string;
        natGateway: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    natGatewaysExplain(params: {
        project: string;
        location: string;
        natGateway: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    networkPeeringsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    networkPeeringsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    networkPeeringsDelete(params: {
        project: string;
        location: string;
        networkPeering: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    networkPeeringsGet(params: {
        project: string;
        location: string;
        networkPeering: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    networkPeeringsExplain(params: {
        project: string;
        location: string;
        networkPeering: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    networksList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    networksCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    networksDelete(params: {
        project: string;
        location: string;
        network: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    networksGet(params: {
        project: string;
        location: string;
        network: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    networksUpdate(params: {
        project: string;
        location: string;
        network: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    networksExplain(params: {
        project: string;
        location: string;
        network: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    networksSuspendEgress(params: {
        project: string;
        location: string;
        network: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    networksTracePacket(params: {
        project: string;
        location: string;
        network: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    packetTracerTrace(params: {
        project: string;
        location: string;
        network: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    networksUndelete(params: {
        project: string;
        location: string;
        network: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    nginxServersList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    nginxServersCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    nginxServersDelete(params: {
        project: string;
        location: string;
        nginxServer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    nginxServersGet(params: {
        project: string;
        location: string;
        nginxServer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    nginxServersUpdate(params: {
        project: string;
        location: string;
        nginxServer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    nginxServersExplain(params: {
        project: string;
        location: string;
        nginxServer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    nginxServersValidateConfig(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    notebookServersList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    notebookServersCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    notebookServersDelete(params: {
        project: string;
        location: string;
        notebookServer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    notebookServersGet(params: {
        project: string;
        location: string;
        notebookServer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    notebookServersUpdate(params: {
        project: string;
        location: string;
        notebookServer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    notebookServersConnectSession(params: {
        project: string;
        location: string;
        notebookServer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    notebookServersOpenSession(params: {
        project: string;
        location: string;
        notebookServer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    notebookServersStart(params: {
        project: string;
        location: string;
        notebookServer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    notebookServersStop(params: {
        project: string;
        location: string;
        notebookServer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    notebookSizesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    notificationChannelsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    notificationChannelsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    notificationChannelsDelete(params: {
        project: string;
        location: string;
        notificationChannel: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    notificationChannelsGet(params: {
        project: string;
        location: string;
        notificationChannel: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    notificationChannelsUpdate(params: {
        project: string;
        location: string;
        notificationChannel: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    notificationChannelsConfirm(params: {
        project: string;
        location: string;
        notificationChannel: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    notificationChannelExplainExplain(params: {
        project: string;
        location: string;
        notificationChannel: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    notificationChannelsTestSend(params: {
        project: string;
        location: string;
        notificationChannel: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    offlineBundlesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    offlineBundlesVerify(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    offlineCellsGet(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    openSearchInstancesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    openSearchInstancesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    openSearchInstancesDelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    openSearchInstancesGet(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    openSearchInstancesUpdate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    openSearchInstanceBackupsList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    openSearchInstanceBackupsCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    openSearchInstanceBackupsGet(params: {
        project: string;
        location: string;
        instance: string;
        backup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    openSearchInstancesExplain(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    openSearchInstancesIssueCredentials(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    openSearchInstancesRestore(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    openSearchInstancesUndelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    locationOperationsGet(params: {
        project: string;
        location: string;
        operation: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    locationOperationsCancel(params: {
        project: string;
        location: string;
        operation: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    locationOperationsWait(params: {
        project: string;
        location: string;
        operation: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ossAppDeploymentsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ossAppDeploymentsGet(params: {
        project: string;
        location: string;
        stack: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ossAppDeploymentsPlanUpdate(params: {
        project: string;
        location: string;
        stack: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ossAppsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ossAppsGet(params: {
        project: string;
        location: string;
        app: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    ossAppsDeploy(params: {
        project: string;
        location: string;
        app: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    ossAppsPlan(params: {
        project: string;
        location: string;
        app: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    packageFeedsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    packageFeedsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    packageFeedsDelete(params: {
        project: string;
        location: string;
        packageFeed: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    packageFeedsGet(params: {
        project: string;
        location: string;
        packageFeed: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    packageFeedsUpdate(params: {
        project: string;
        location: string;
        packageFeed: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    feedPackageVersionsList(params: {
        project: string;
        location: string;
        packageFeed: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    feedPackageVersionsDelete(params: {
        project: string;
        location: string;
        packageFeed: string;
        packageVersion: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    feedPackagesList(params: {
        project: string;
        location: string;
        packageFeed: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    feedTokensList(params: {
        project: string;
        location: string;
        packageFeed: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    feedTokensCreate(params: {
        project: string;
        location: string;
        packageFeed: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    feedTokensRevoke(params: {
        project: string;
        location: string;
        packageFeed: string;
        feedToken: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    packageFeedsApplyRetention(params: {
        project: string;
        location: string;
        packageFeed: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchComplianceReportsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchComplianceReportsExport(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchComplianceReportsSummary(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchPoliciesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchPoliciesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    patchPoliciesDelete(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchPoliciesGet(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchRunsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchRunsGet(params: {
        project: string;
        location: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchRunsCancel(params: {
        project: string;
        location: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchRunsSteps(params: {
        project: string;
        location: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchRunsPlan(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    patchRunsStart(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    patchScansList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchScansGet(params: {
        project: string;
        location: string;
        scan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchScansStart(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    patchUpdatesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchWindowsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchWindowsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    patchWindowsDelete(params: {
        project: string;
        location: string;
        window: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchWindowsGet(params: {
        project: string;
        location: string;
        window: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchWindowsPreview(params: {
        project: string;
        location: string;
        window: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    patchWindowsSetEnabled(params: {
        project: string;
        location: string;
        window: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pgDumpsImport(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pipelinesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pipelinesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pipelinesDelete(params: {
        project: string;
        location: string;
        pipeline: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pipelinesGet(params: {
        project: string;
        location: string;
        pipeline: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pipelinesUpdate(params: {
        project: string;
        location: string;
        pipeline: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    releasesList(params: {
        project: string;
        location: string;
        pipeline: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    releasesCreate(params: {
        project: string;
        location: string;
        pipeline: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    releasesDelete(params: {
        project: string;
        location: string;
        pipeline: string;
        release: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    releasesGet(params: {
        project: string;
        location: string;
        pipeline: string;
        release: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    releaseExplainExplain(params: {
        project: string;
        location: string;
        pipeline: string;
        release: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    releasesPromote(params: {
        project: string;
        location: string;
        pipeline: string;
        release: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    releasesUndelete(params: {
        project: string;
        location: string;
        pipeline: string;
        release: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pipelineExplainExplain(params: {
        project: string;
        location: string;
        pipeline: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pipelinesUndelete(params: {
        project: string;
        location: string;
        pipeline: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    placementPoliciesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    placementPoliciesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    placementPoliciesDelete(params: {
        project: string;
        location: string;
        placementPolicy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    placementPoliciesGet(params: {
        project: string;
        location: string;
        placementPolicy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    placementPoliciesUpdate(params: {
        project: string;
        location: string;
        placementPolicy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    plansList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    plansCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    plansGet(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    plansApply(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    plansApprove(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    plansChallenge(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    plansReject(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    portForwardsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    portForwardsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    portForwardsDelete(params: {
        project: string;
        location: string;
        portForward: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    portForwardsGet(params: {
        project: string;
        location: string;
        portForward: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    portForwardsExplain(params: {
        project: string;
        location: string;
        portForward: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresClustersList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresClustersCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresClustersDelete(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresClustersGet(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresClustersUpdate(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresBackupsList(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresBackupsCreate(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresBackupsGet(params: {
        project: string;
        location: string;
        cluster: string;
        backup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresDatabasesList(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresDatabasesCreate(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresDatabasesDelete(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresDatabasesGet(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresDatabasesUpdate(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cdcStreamsList(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cdcStreamsCreate(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cdcStreamsDelete(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        cdcStream: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cdcStreamsGet(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        cdcStream: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cdcStreamsUpdate(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        cdcStream: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cdcStreamsListEvents(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        cdcStream: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cdcStreamsGetTail(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        cdcStream: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cdcStreamsCheck(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        cdcStream: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    cdcStreamsPause(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        cdcStream: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cdcStreamsReset(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        cdcStream: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cdcStreamsResume(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        cdcStream: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    cdcStreamsInspect(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    dataApisList(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dataApisCreate(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    dataApisDelete(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        dataApi: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dataApisGet(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        dataApi: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dataApisUpdate(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        dataApi: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    dataApisGetReference(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        dataApi: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dataApisGetUsage(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        dataApi: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dataApisAcknowledge(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        dataApi: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    dataApisCheck(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        dataApi: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    dataApisInspect(params: {
        project: string;
        location: string;
        cluster: string;
        database: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresRolesList(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresRolesCreate(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresRolesDelete(params: {
        project: string;
        location: string;
        cluster: string;
        role: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresRolesGet(params: {
        project: string;
        location: string;
        cluster: string;
        role: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresRolesUpdate(params: {
        project: string;
        location: string;
        cluster: string;
        role: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresRolesRotatePassword(params: {
        project: string;
        location: string;
        cluster: string;
        role: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresOperatingCancelSession(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresClustersClone(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresClustersExplain(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresOperatingFailover(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresOperatingGetUsage(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresClustersHibernate(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresClustersIssueRoleLease(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresOperatingListExtensions(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresOperatingListInstances(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresOperatingListLogs(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresOperatingListParameters(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresOperatingListSessions(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresOperatingListSwitchovers(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresOperatingQuery(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresOperatingQueryInsights(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresOperatingResetQueryInsights(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresClustersRestore(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresOperatingSwitchover(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresOperatingTerminateSession(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postgresClustersUndelete(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postgresClustersWake(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postureFindingsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postureFindingsGet(params: {
        project: string;
        location: string;
        finding: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postureFindingsMute(params: {
        project: string;
        location: string;
        finding: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    postureFindingsUnmute(params: {
        project: string;
        location: string;
        finding: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    postureSummariesGet(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    previewsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    previewsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    previewsDelete(params: {
        project: string;
        location: string;
        preview: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    previewsGet(params: {
        project: string;
        location: string;
        preview: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    previewsUpdate(params: {
        project: string;
        location: string;
        preview: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    previewsClose(params: {
        project: string;
        location: string;
        preview: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    previewExplainExplain(params: {
        project: string;
        location: string;
        preview: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    previewsRevokeShare(params: {
        project: string;
        location: string;
        preview: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    previewsShare(params: {
        project: string;
        location: string;
        preview: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    previewsTouch(params: {
        project: string;
        location: string;
        preview: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    previewsValidateEdge(params: {
        project: string;
        location: string;
        preview: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    privateEndpointsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    privateEndpointsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    privateEndpointsDelete(params: {
        project: string;
        location: string;
        privateEndpoint: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    privateEndpointsGet(params: {
        project: string;
        location: string;
        privateEndpoint: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    privateEndpointsUpdate(params: {
        project: string;
        location: string;
        privateEndpoint: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    privateEndpointsExplain(params: {
        project: string;
        location: string;
        privateEndpoint: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    privateZonesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    privateZonesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    privateZonesDelete(params: {
        project: string;
        location: string;
        privateZone: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    privateZonesGet(params: {
        project: string;
        location: string;
        privateZone: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    privateZonesUpdate(params: {
        project: string;
        location: string;
        privateZone: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    privateZonesExplain(params: {
        project: string;
        location: string;
        privateZone: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    projectBundlesExport(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    projectBundlesImport(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    backupInventoryList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupInventoryGet(params: {
        project: string;
        location: string;
        protectedResource: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    backupInventorySummary(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    protectionPoliciesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    protectionPoliciesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    protectionPoliciesDelete(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    protectionPoliciesGet(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    protectionPoliciesAssign(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    protectionPoliciesAssignments(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    protectionPoliciesUnassign(params: {
        project: string;
        location: string;
        policy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    publicImagesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    publicImagesGet(params: {
        project: string;
        location: string;
        publicImage: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushApplicationsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushApplicationsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushApplicationsDelete(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushApplicationsGet(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushApplicationsUpdate(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushDevicesList(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushDevicesRegister(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushDevicesDelete(params: {
        project: string;
        location: string;
        pushApplication: string;
        device: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushDevicesGet(params: {
        project: string;
        location: string;
        pushApplication: string;
        device: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushDevicesUpdate(params: {
        project: string;
        location: string;
        pushApplication: string;
        device: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushDevicesEraseUser(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushNotificationsList(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushNotificationsGet(params: {
        project: string;
        location: string;
        pushApplication: string;
        notification: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushResultsList(params: {
        project: string;
        location: string;
        pushApplication: string;
        notification: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushNotificationsCancel(params: {
        project: string;
        location: string;
        pushApplication: string;
        notification: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushNotificationsSend(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushTemplatesList(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushTemplatesCreate(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushTemplatesDelete(params: {
        project: string;
        location: string;
        pushApplication: string;
        template: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushTemplatesGet(params: {
        project: string;
        location: string;
        pushApplication: string;
        template: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushTemplatesUpdate(params: {
        project: string;
        location: string;
        pushApplication: string;
        template: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushTemplatesPreview(params: {
        project: string;
        location: string;
        pushApplication: string;
        template: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushTopicsList(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushTopicsCreate(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushTopicsDelete(params: {
        project: string;
        location: string;
        pushApplication: string;
        topic: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushTopicsGet(params: {
        project: string;
        location: string;
        pushApplication: string;
        topic: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushTopicsListDevices(params: {
        project: string;
        location: string;
        pushApplication: string;
        topic: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    pushTopicsSubscribe(params: {
        project: string;
        location: string;
        pushApplication: string;
        topic: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushTopicsUnsubscribe(params: {
        project: string;
        location: string;
        pushApplication: string;
        topic: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushApplicationsRemoveChannel(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushApplicationsRotateWebKey(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushApplicationsSetChannel(params: {
        project: string;
        location: string;
        pushApplication: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    pushUsageGet(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    queuesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    queuesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    queuesDelete(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    queuesGet(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    queuesUpdate(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    queuesAck(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    queuesExplain(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    queuesExtendLease(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    queuesListConsumers(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    queuesNack(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    queuesPeek(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    queuesPurge(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    queuesReceive(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    queuesRedrive(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    queuesSend(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    queuesUndelete(params: {
        project: string;
        location: string;
        queue: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    quotaRequestsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    quotaRequestsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    quotaRequestsGet(params: {
        project: string;
        location: string;
        quotaRequest: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    quotaRequestsCancel(params: {
        project: string;
        location: string;
        quotaRequest: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    quotasList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    quotasGet(params: {
        project: string;
        location: string;
        quota: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    realtimeChannelsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    realtimeChannelsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    realtimeChannelsDelete(params: {
        project: string;
        location: string;
        realtimeChannel: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    realtimeChannelsGet(params: {
        project: string;
        location: string;
        realtimeChannel: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    realtimeChannelsExplain(params: {
        project: string;
        location: string;
        realtimeChannel: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    realtimeChannelsIssueConnectionToken(params: {
        project: string;
        location: string;
        realtimeChannel: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    realtimeChannelsPublishTest(params: {
        project: string;
        location: string;
        realtimeChannel: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    realtimeChannelsReadHistory(params: {
        project: string;
        location: string;
        realtimeChannel: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    receivedSharesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    receivedSharesGet(params: {
        project: string;
        location: string;
        receivedShare: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    receivedSharesAccept(params: {
        project: string;
        location: string;
        receivedShare: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    receivedSharesDecline(params: {
        project: string;
        location: string;
        receivedShare: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    recoveryPlansList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    recoveryPlansCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    recoveryPlansDelete(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    recoveryPlansGet(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    recoveryPlansUpdate(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    recoveryPlansDrill(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    recoveryPlansFailback(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    recoveryPlansFailover(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    recoveryPlansPlanFailback(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    recoveryPlansPlanFailover(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    recoveryPlansValidate(params: {
        project: string;
        location: string;
        plan: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    recoveryReadinessList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    recoveryRunsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    recoveryRunsGet(params: {
        project: string;
        location: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    recoveryRunsConfirmStep(params: {
        project: string;
        location: string;
        run: string;
        step: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    recoveryRunsGiveUpStep(params: {
        project: string;
        location: string;
        run: string;
        step: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    recoveryRunsRetryStep(params: {
        project: string;
        location: string;
        run: string;
        step: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    recoveryRunsCancel(params: {
        project: string;
        location: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    recoveryRunsPause(params: {
        project: string;
        location: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    recoveryRunsResume(params: {
        project: string;
        location: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlRegisteredModelsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlRegisteredModelsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mlRegisteredModelsDelete(params: {
        project: string;
        location: string;
        registeredModel: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlRegisteredModelsGet(params: {
        project: string;
        location: string;
        registeredModel: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlModelVersionsList(params: {
        project: string;
        location: string;
        registeredModel: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlModelVersionsCreate(params: {
        project: string;
        location: string;
        registeredModel: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mlModelVersionsGet(params: {
        project: string;
        location: string;
        registeredModel: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    mlModelVersionsUpdate(params: {
        project: string;
        location: string;
        registeredModel: string;
        version: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mlModelVersionsLink(params: {
        project: string;
        location: string;
        registeredModel: string;
        version: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    mlModelVersionsTransition(params: {
        project: string;
        location: string;
        registeredModel: string;
        version: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    registryRepositoriesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    registryRepositoriesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    registryRepositoriesDelete(params: {
        project: string;
        location: string;
        registryRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    registryRepositoriesGet(params: {
        project: string;
        location: string;
        registryRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    registryRepositoriesUpdate(params: {
        project: string;
        location: string;
        registryRepository: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    registryRepositoryExplainExplain(params: {
        project: string;
        location: string;
        registryRepository: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    registryRepositoriesIssueToken(params: {
        project: string;
        location: string;
        registryRepository: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    registryRepositoriesRecordArtifact(params: {
        project: string;
        location: string;
        registryRepository: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    registryRepositoriesUndelete(params: {
        project: string;
        location: string;
        registryRepository: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    registryRepositoriesVerifyAdmission(params: {
        project: string;
        location: string;
        registryRepository: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    reservedAddressesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    reservedAddressesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    reservedAddressesDelete(params: {
        project: string;
        location: string;
        reservedAddress: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    reservedAddressesGet(params: {
        project: string;
        location: string;
        reservedAddress: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    reservedAddressesUpdate(params: {
        project: string;
        location: string;
        reservedAddress: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    reservedAddressesAttach(params: {
        project: string;
        location: string;
        reservedAddress: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    reservedAddressesDetach(params: {
        project: string;
        location: string;
        reservedAddress: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    reservedAddressesExplain(params: {
        project: string;
        location: string;
        reservedAddress: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    projectResidencyGetResidencyReport(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    resourceGraphLanguage(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    resourceGraphQuery(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    resourceGroupsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    resourceGroupsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    resourceGroupsDelete(params: {
        project: string;
        location: string;
        group: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    resourceGroupsGet(params: {
        project: string;
        location: string;
        group: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    resourceGroupsUpdate(params: {
        project: string;
        location: string;
        group: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    resourceGroupsMembers(params: {
        project: string;
        location: string;
        group: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    resourceSharesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    resourceSharesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    resourceSharesGet(params: {
        project: string;
        location: string;
        resourceShare: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    resourceSharesRevoke(params: {
        project: string;
        location: string;
        resourceShare: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    restoreTestsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    restoreTestsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    restoreTestsGet(params: {
        project: string;
        location: string;
        restoreTest: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    restoreTestsCancel(params: {
        project: string;
        location: string;
        restoreTest: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    restoreTestsIssues(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    routeTablesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    routeTablesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    routeTablesDelete(params: {
        project: string;
        location: string;
        routeTable: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    routeTablesGet(params: {
        project: string;
        location: string;
        routeTable: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    routeTablesUpdate(params: {
        project: string;
        location: string;
        routeTable: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    routeTablesExplain(params: {
        project: string;
        location: string;
        routeTable: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sanSnapshotsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sanSnapshotsDelete(params: {
        project: string;
        location: string;
        sanSnapshot: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sanSnapshotsGet(params: {
        project: string;
        location: string;
        sanSnapshot: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sanSnapshotsExplain(params: {
        project: string;
        location: string;
        sanSnapshot: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sanVolumeGroupsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sanVolumeGroupsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sanVolumeGroupsDelete(params: {
        project: string;
        location: string;
        volumeGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sanVolumeGroupsGet(params: {
        project: string;
        location: string;
        volumeGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sanVolumeGroupsUpdate(params: {
        project: string;
        location: string;
        volumeGroup: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sanVolumeGroupsExplain(params: {
        project: string;
        location: string;
        volumeGroup: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sanVolumesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sanVolumesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sanVolumesDelete(params: {
        project: string;
        location: string;
        sanVolume: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sanVolumesGet(params: {
        project: string;
        location: string;
        sanVolume: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sanVolumesUpdate(params: {
        project: string;
        location: string;
        sanVolume: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sanVolumesExplain(params: {
        project: string;
        location: string;
        sanVolume: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sanVolumesSnapshot(params: {
        project: string;
        location: string;
        sanVolume: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sandboxesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxesDelete(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sandboxesGet(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sandboxesUpdate(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxPortsList(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sandboxPortsAdd(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxPortsRemove(params: {
        project: string;
        location: string;
        sandbox: string;
        port: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sandboxActionsListSessions(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sandboxSnapshotsList(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sandboxSnapshotsCreate(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxSnapshotsDelete(params: {
        project: string;
        location: string;
        sandbox: string;
        snapshot: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sandboxSnapshotsRestore(params: {
        project: string;
        location: string;
        sandbox: string;
        snapshot: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sandboxWave4ActionsClaim(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxWave4ActionsCloseSession(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxWave4ActionsConnectSession(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxActionsExec(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxExplainExplain(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxActionsExtend(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxActionsListFiles(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxWave4ActionsOpenSession(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxActionsReadFiles(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxActionsResize(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxWave4ActionsSaveWorkspace(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sandboxWave4ActionsSessionChallenge(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sandboxActionsSleep(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sandboxActionsUndelete(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sandboxActionsWake(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sandboxActionsWriteFiles(params: {
        project: string;
        location: string;
        sandbox: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    savedLakeQueriesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    savedLakeQueriesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    savedLakeQueriesDelete(params: {
        project: string;
        location: string;
        savedLakeQuery: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    savedLakeQueriesGet(params: {
        project: string;
        location: string;
        savedLakeQuery: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    savedLakeQueriesUpdate(params: {
        project: string;
        location: string;
        savedLakeQuery: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    savedLogQueriesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    savedLogQueriesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    savedLogQueriesDelete(params: {
        project: string;
        location: string;
        savedLogQuery: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    savedLogQueriesGet(params: {
        project: string;
        location: string;
        savedLogQuery: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    savedLogQueriesUpdate(params: {
        project: string;
        location: string;
        savedLogQuery: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    savedQueriesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    savedQueriesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    savedQueriesDelete(params: {
        project: string;
        location: string;
        query: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    savedQueriesGet(params: {
        project: string;
        location: string;
        query: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    scheduledEventsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    scheduledEventsGet(params: {
        project: string;
        location: string;
        scheduledEvent: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    schedulesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    schedulesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    schedulesDelete(params: {
        project: string;
        location: string;
        schedule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    schedulesGet(params: {
        project: string;
        location: string;
        schedule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    schedulesUpdate(params: {
        project: string;
        location: string;
        schedule: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    scheduleWebhookDisableWebhook(params: {
        project: string;
        location: string;
        schedule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    scheduleWebhookEnableWebhook(params: {
        project: string;
        location: string;
        schedule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    scheduleExplainExplain(params: {
        project: string;
        location: string;
        schedule: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    scheduleLifecycleResume(params: {
        project: string;
        location: string;
        schedule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    scheduleWebhookRotateWebhookSecret(params: {
        project: string;
        location: string;
        schedule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    scheduleRunsRunNow(params: {
        project: string;
        location: string;
        schedule: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    scheduleLifecycleSuspend(params: {
        project: string;
        location: string;
        schedule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    scheduleLifecycleUndelete(params: {
        project: string;
        location: string;
        schedule: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    scheduleRunsPreview(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    secretsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    secretsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    secretsDelete(params: {
        project: string;
        location: string;
        secret: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    secretsGet(params: {
        project: string;
        location: string;
        secret: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    secretsUpdate(params: {
        project: string;
        location: string;
        secret: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    secretVersionsList(params: {
        project: string;
        location: string;
        secret: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    secretVersionsGet(params: {
        project: string;
        location: string;
        secret: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    secretVersionLifecycleAccess(params: {
        project: string;
        location: string;
        secret: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    secretVersionLifecycleCancelDestroy(params: {
        project: string;
        location: string;
        secret: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    secretVersionLifecycleDestroyVersion(params: {
        project: string;
        location: string;
        secret: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    secretVersionLifecycleDisableVersion(params: {
        project: string;
        location: string;
        secret: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    secretVersionLifecycleEnableVersion(params: {
        project: string;
        location: string;
        secret: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    secretLifecycleAddVersion(params: {
        project: string;
        location: string;
        secret: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    secretExplainExplain(params: {
        project: string;
        location: string;
        secret: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    secretLifecyclePurge(params: {
        project: string;
        location: string;
        secret: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    secretLifecycleUndelete(params: {
        project: string;
        location: string;
        secret: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    serviceGoalsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    serviceGoalsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    serviceGoalsDelete(params: {
        project: string;
        location: string;
        serviceGoal: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    serviceGoalsGet(params: {
        project: string;
        location: string;
        serviceGoal: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    serviceGoalsUpdate(params: {
        project: string;
        location: string;
        serviceGoal: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    serviceGoalSamplesSamples(params: {
        project: string;
        location: string;
        serviceGoal: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    serviceGoalExplainExplain(params: {
        project: string;
        location: string;
        serviceGoal: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sftpServersList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sftpServersCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sftpServersDelete(params: {
        project: string;
        location: string;
        sftpServer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sftpServersGet(params: {
        project: string;
        location: string;
        sftpServer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sftpServersUpdate(params: {
        project: string;
        location: string;
        sftpServer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sftpEventsList(params: {
        project: string;
        location: string;
        sftpServer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sftpUsersList(params: {
        project: string;
        location: string;
        sftpServer: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sftpUsersCreate(params: {
        project: string;
        location: string;
        sftpServer: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sftpUsersDelete(params: {
        project: string;
        location: string;
        sftpServer: string;
        sftpUser: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sftpUsersGet(params: {
        project: string;
        location: string;
        sftpServer: string;
        sftpUser: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sftpUsersUpdate(params: {
        project: string;
        location: string;
        sftpServer: string;
        sftpUser: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    shareEventsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    shareableResourceTypesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sitesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sitesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sitesDelete(params: {
        project: string;
        location: string;
        site: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sitesGet(params: {
        project: string;
        location: string;
        site: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sitesUpdate(params: {
        project: string;
        location: string;
        site: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    siteExplainExplain(params: {
        project: string;
        location: string;
        site: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sitesGetFile(params: {
        project: string;
        location: string;
        site: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sitesListFiles(params: {
        project: string;
        location: string;
        site: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sitesListVersions(params: {
        project: string;
        location: string;
        site: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sitesPublish(params: {
        project: string;
        location: string;
        site: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sitesRollback(params: {
        project: string;
        location: string;
        site: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sitesSaveFiles(params: {
        project: string;
        location: string;
        site: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sitesUndelete(params: {
        project: string;
        location: string;
        site: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sourceConnectionsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sourceConnectionsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sourceConnectionsDelete(params: {
        project: string;
        location: string;
        sourceConnection: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sourceConnectionsGet(params: {
        project: string;
        location: string;
        sourceConnection: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sourceConnectionsListBranches(params: {
        project: string;
        location: string;
        sourceConnection: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sourceConnectionsListRepositories(params: {
        project: string;
        location: string;
        sourceConnection: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sourceConnectionsSetToken(params: {
        project: string;
        location: string;
        sourceConnection: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sourceConnectionsBeginConnect(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sourceConnectionsFinishConnect(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sourceConnectionsOptions(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    speechOperationsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    speechOperationsRun(params: {
        project: string;
        location: string;
        speechOperation: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sshKeysList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sshKeysCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sshKeysDelete(params: {
        project: string;
        location: string;
        sshKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sshKeysGet(params: {
        project: string;
        location: string;
        sshKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    sshKeysUpdate(params: {
        project: string;
        location: string;
        sshKey: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    sshKeysGenerate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    steeringPoliciesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    steeringPoliciesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    steeringPoliciesDelete(params: {
        project: string;
        location: string;
        steeringPolicy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    steeringPoliciesGet(params: {
        project: string;
        location: string;
        steeringPolicy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    steeringPoliciesUpdate(params: {
        project: string;
        location: string;
        steeringPolicy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    steeringPoliciesExplain(params: {
        project: string;
        location: string;
        steeringPolicy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    steeringPoliciesResolve(params: {
        project: string;
        location: string;
        steeringPolicy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    streamClustersList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamClustersCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    streamClustersDelete(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamClustersGet(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamClustersUpdate(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    streamAclsList(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamAclsCreate(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    streamAclsDelete(params: {
        project: string;
        location: string;
        cluster: string;
        acl: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamAclsApplyTemplate(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    streamClustersGetConnection(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamConsumerGroupsList(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamConsumerGroupsGet(params: {
        project: string;
        location: string;
        cluster: string;
        group: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamConsumerGroupsLagAlertRule(params: {
        project: string;
        location: string;
        cluster: string;
        group: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    streamConsumerGroupsResetOffsets(params: {
        project: string;
        location: string;
        cluster: string;
        group: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    streamTopicsList(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamTopicsCreate(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    streamTopicsDelete(params: {
        project: string;
        location: string;
        cluster: string;
        topic: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamTopicsGet(params: {
        project: string;
        location: string;
        cluster: string;
        topic: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamTopicsUpdate(params: {
        project: string;
        location: string;
        cluster: string;
        topic: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    streamUsersList(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamUsersCreate(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    streamUsersDelete(params: {
        project: string;
        location: string;
        cluster: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamUsersGet(params: {
        project: string;
        location: string;
        cluster: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamUsersRotatePassword(params: {
        project: string;
        location: string;
        cluster: string;
        user: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    streamUsersTest(params: {
        project: string;
        location: string;
        cluster: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    streamClustersScaleStorage(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    streamClustersUpgrade(params: {
        project: string;
        location: string;
        cluster: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    subnetsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    subnetsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    subnetsDelete(params: {
        project: string;
        location: string;
        subnet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    subnetsGet(params: {
        project: string;
        location: string;
        subnet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    subnetsUpdate(params: {
        project: string;
        location: string;
        subnet: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    subnetsEffectiveRules(params: {
        project: string;
        location: string;
        subnet: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    subnetsExplain(params: {
        project: string;
        location: string;
        subnet: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    telemetryGatewayGrafanaDatasource(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    telemetryGatewayGrafanaQuery(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    telemetryGatewayIngestOtlp(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    telemetryGatewayQueryPromql(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    timeSeriesInstancesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    timeSeriesInstancesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    timeSeriesInstancesDelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    timeSeriesInstancesGet(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    timeSeriesInstancesUpdate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    timeSeriesInstanceBackupsList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    timeSeriesInstanceBackupsCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    timeSeriesInstanceBackupsGet(params: {
        project: string;
        location: string;
        instance: string;
        backup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    timeSeriesInstanceTablesList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    timeSeriesInstanceTablesCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    timeSeriesInstanceTablesDelete(params: {
        project: string;
        location: string;
        instance: string;
        table: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    timeSeriesInstanceTablesGet(params: {
        project: string;
        location: string;
        instance: string;
        table: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    timeSeriesInstanceTablesAggregate(params: {
        project: string;
        location: string;
        instance: string;
        table: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    timeSeriesInstanceTablesIngest(params: {
        project: string;
        location: string;
        instance: string;
        table: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    timeSeriesInstancesExplain(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    timeSeriesInstancesIssueCredentials(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    timeSeriesInstancesRestore(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    timeSeriesInstancesUndelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    topicSubscriptionsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    topicSubscriptionsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    topicSubscriptionsDelete(params: {
        project: string;
        location: string;
        topicSubscription: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    topicSubscriptionsGet(params: {
        project: string;
        location: string;
        topicSubscription: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    topicSubscriptionsAcknowledge(params: {
        project: string;
        location: string;
        topicSubscription: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    topicSubscriptionsExplain(params: {
        project: string;
        location: string;
        topicSubscription: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    topicSubscriptionsExtendLease(params: {
        project: string;
        location: string;
        topicSubscription: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    topicSubscriptionsNack(params: {
        project: string;
        location: string;
        topicSubscription: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    topicSubscriptionsPull(params: {
        project: string;
        location: string;
        topicSubscription: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    topicSubscriptionsReplay(params: {
        project: string;
        location: string;
        topicSubscription: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    topicsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    topicsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    topicsDelete(params: {
        project: string;
        location: string;
        topic: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    topicsGet(params: {
        project: string;
        location: string;
        topic: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    topicsExplain(params: {
        project: string;
        location: string;
        topic: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    topicsPublish(params: {
        project: string;
        location: string;
        topic: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    topicsTestFilter(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    projectTopologyQuery(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    tracesGet(params: {
        project: string;
        location: string;
        traceId: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    tracesSearch(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    trainingJobsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    trainingJobsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    trainingJobsDelete(params: {
        project: string;
        location: string;
        trainingJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    trainingJobsGet(params: {
        project: string;
        location: string;
        trainingJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    trainingJobsUpdate(params: {
        project: string;
        location: string;
        trainingJob: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    trainingJobsListCheckpoints(params: {
        project: string;
        location: string;
        trainingJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    trainingJobsCancel(params: {
        project: string;
        location: string;
        trainingJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    trainingJobsCheckpoint(params: {
        project: string;
        location: string;
        trainingJob: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    trainingJobsExplain(params: {
        project: string;
        location: string;
        trainingJob: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    trainingJobsResume(params: {
        project: string;
        location: string;
        trainingJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    trainingJobsSuspend(params: {
        project: string;
        location: string;
        trainingJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    trainingJobsUndelete(params: {
        project: string;
        location: string;
        trainingJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    trainingJobsExplainCollection(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    transferJobsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    transferJobsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    transferJobsDelete(params: {
        project: string;
        location: string;
        transferJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    transferJobsGet(params: {
        project: string;
        location: string;
        transferJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    transferJobsUpdate(params: {
        project: string;
        location: string;
        transferJob: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    transferRunsList(params: {
        project: string;
        location: string;
        transferJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    transferRunsGet(params: {
        project: string;
        location: string;
        transferJob: string;
        run: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    transferJobsApply(params: {
        project: string;
        location: string;
        transferJob: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    transferJobsCancel(params: {
        project: string;
        location: string;
        transferJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    transferJobsEnableSync(params: {
        project: string;
        location: string;
        transferJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    transferJobsExplain(params: {
        project: string;
        location: string;
        transferJob: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    transferJobsPlan(params: {
        project: string;
        location: string;
        transferJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    transferJobsRun(params: {
        project: string;
        location: string;
        transferJob: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    uptimeChecksList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    uptimeChecksCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    uptimeChecksDelete(params: {
        project: string;
        location: string;
        uptimeCheck: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    uptimeChecksGet(params: {
        project: string;
        location: string;
        uptimeCheck: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    uptimeChecksUpdate(params: {
        project: string;
        location: string;
        uptimeCheck: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    uptimeCheckResultsResults(params: {
        project: string;
        location: string;
        uptimeCheck: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    uptimeCheckExplainExplain(params: {
        project: string;
        location: string;
        uptimeCheck: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    uptimeCheckLifecycleRunProbe(params: {
        project: string;
        location: string;
        uptimeCheck: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    uptimeCheckLifecycleUndelete(params: {
        project: string;
        location: string;
        uptimeCheck: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyInstancesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyInstancesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyInstancesDelete(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyInstancesGet(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyInstancesUpdate(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyAclListAclUsers(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyAclCreateAclUser(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyAclDeleteAclUser(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        aclUser: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyAclRotateAclUserPassword(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        aclUser: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyAclUpdateAclUser(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        aclUser: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyBackupsListBackups(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyBackupsCreateBackup(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyBackupsDeleteBackup(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        backup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyBackupsGetBackup(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        backup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyBackupsRestoreBackup(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        backup: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyModulesListModules(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyModulesDisableModule(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        module: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyModulesEnableModule(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        module: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyInstancesExplain(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyHaFailover(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyOperatingFlush(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyBackupsGetBackupPolicy(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyClusterGetCluster(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyOperatingGetKey(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyKeyReportsGetKeyspace(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyBackupsGetRestore(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyOperatingGetStats(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyInstancesIssueCredentials(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyKeyReportsListBigKeys(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyHaListFailovers(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyKeyReportsListHotKeys(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyOperatingListKeys(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyHaListMembers(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyClusterListReshards(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyOperatingListSlowlog(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyOperatingResetSlowlog(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyClusterReshard(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyOperatingRevokeCredentials(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyBackupsSetBackupPolicy(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyInstancesSleep(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyInstancesUndelete(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyInstancesWake(params: {
        project: string;
        location: string;
        valkeyInstance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    valkeyClusterCreateCluster(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    valkeyBackupsImportRdb(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vectorDbInstancesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vectorDbInstancesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vectorDbInstancesDelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vectorDbInstancesGet(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vectorDbInstancesUpdate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vectorDbInstanceBackupsList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vectorDbInstanceBackupsCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vectorDbInstanceBackupsGet(params: {
        project: string;
        location: string;
        instance: string;
        backup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vectorDbInstanceCollectionsList(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vectorDbInstanceCollectionsCreate(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vectorDbInstanceCollectionsDelete(params: {
        project: string;
        location: string;
        instance: string;
        collection: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vectorDbInstanceCollectionsGet(params: {
        project: string;
        location: string;
        instance: string;
        collection: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vectorDbInstanceCollectionsDeletePoints(params: {
        project: string;
        location: string;
        instance: string;
        collection: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vectorDbInstanceCollectionsSearch(params: {
        project: string;
        location: string;
        instance: string;
        collection: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vectorDbInstanceCollectionsUpsert(params: {
        project: string;
        location: string;
        instance: string;
        collection: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vectorDbInstancesExplain(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vectorDbInstancesIssueCredentials(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vectorDbInstancesRestore(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vectorDbInstancesUndelete(params: {
        project: string;
        location: string;
        instance: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    virtualHubsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    virtualHubsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    virtualHubsDelete(params: {
        project: string;
        location: string;
        virtualHub: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    virtualHubsGet(params: {
        project: string;
        location: string;
        virtualHub: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    virtualHubsUpdate(params: {
        project: string;
        location: string;
        virtualHub: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    virtualHubsEffectiveRoutes(params: {
        project: string;
        location: string;
        virtualHub: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    virtualHubsExplain(params: {
        project: string;
        location: string;
        virtualHub: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    virtualHubsRouteLookup(params: {
        project: string;
        location: string;
        virtualHub: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    visionOperationsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    visionOperationsRun(params: {
        project: string;
        location: string;
        visionOperation: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vmGroupsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vmGroupsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vmGroupsDelete(params: {
        project: string;
        location: string;
        vmGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vmGroupsGet(params: {
        project: string;
        location: string;
        vmGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vmGroupsUpdate(params: {
        project: string;
        location: string;
        vmGroup: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vmGroupsListAutoscalerDecisions(params: {
        project: string;
        location: string;
        vmGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vmGroupsListEvents(params: {
        project: string;
        location: string;
        vmGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vmGroupsListMembers(params: {
        project: string;
        location: string;
        vmGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vmGroupsSetScaleInProtection(params: {
        project: string;
        location: string;
        vmGroup: string;
        member: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vmGroupsAbortRollout(params: {
        project: string;
        location: string;
        vmGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vmGroupsPromoteRollout(params: {
        project: string;
        location: string;
        vmGroup: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vmGroupsResize(params: {
        project: string;
        location: string;
        vmGroup: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vpnGatewaysList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vpnGatewaysCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vpnGatewaysDelete(params: {
        project: string;
        location: string;
        vpnGateway: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vpnGatewaysGet(params: {
        project: string;
        location: string;
        vpnGateway: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vpnGatewaysUpdate(params: {
        project: string;
        location: string;
        vpnGateway: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vpnGatewaysExplain(params: {
        project: string;
        location: string;
        vpnGateway: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vpnSitesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vpnSitesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vpnSitesDelete(params: {
        project: string;
        location: string;
        vpnSite: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vpnSitesGet(params: {
        project: string;
        location: string;
        vpnSite: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vpnSitesUpdate(params: {
        project: string;
        location: string;
        vpnSite: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vpnSitesEffectiveRoutes(params: {
        project: string;
        location: string;
        vpnSite: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vpnSitesPeerConfiguration(params: {
        project: string;
        location: string;
        vpnSite: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    vpnSitesExplain(params: {
        project: string;
        location: string;
        vpnSite: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    vpnSitesRouteLookup(params: {
        project: string;
        location: string;
        vpnSite: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    wafPoliciesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    wafPoliciesCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    wafPoliciesDelete(params: {
        project: string;
        location: string;
        wafPolicy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    wafPoliciesGet(params: {
        project: string;
        location: string;
        wafPolicy: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    wafPoliciesUpdate(params: {
        project: string;
        location: string;
        wafPolicy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    wafPoliciesExplain(params: {
        project: string;
        location: string;
        wafPolicy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    wafPoliciesTestRequest(params: {
        project: string;
        location: string;
        wafPolicy: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webAppFrameworksList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppFrameworksGet(params: {
        project: string;
        location: string;
        framework: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppTemplatesList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webAppsDelete(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppsGet(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppsUpdate(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webAppsAbortRollout(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppsAdvanceRollout(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppsDeploy(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webAppExplainExplain(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webAppsGetFile(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppsListBuilds(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppsListFiles(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppsListHealthResults(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppsListRevisions(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppsRestart(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppsRollback(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webAppsSaveFiles(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webAppsSetTraffic(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webAppsStartRollout(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webAppsSwap(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webAppsTestAddress(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webAppsTestCors(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webAppsUndelete(params: {
        project: string;
        location: string;
        webApp: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webhookEndpointsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webhookEndpointsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webhookEndpointsDelete(params: {
        project: string;
        location: string;
        endpoint: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webhookEndpointsGet(params: {
        project: string;
        location: string;
        endpoint: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webhookEndpointsUpdate(params: {
        project: string;
        location: string;
        endpoint: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webhookEndpointsExplain(params: {
        project: string;
        location: string;
        endpoint: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webhookEndpointsListAttempts(params: {
        project: string;
        location: string;
        endpoint: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    webhookEndpointsRedeliver(params: {
        project: string;
        location: string;
        endpoint: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webhookEndpointsRotateSecret(params: {
        project: string;
        location: string;
        endpoint: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webhookEndpointsSendTestEvent(params: {
        project: string;
        location: string;
        endpoint: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    webhookEndpointsUndelete(params: {
        project: string;
        location: string;
        endpoint: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowsList(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowsCreate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    workflowsDelete(params: {
        project: string;
        location: string;
        workflow: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowsGet(params: {
        project: string;
        location: string;
        workflow: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowExecutionsList(params: {
        project: string;
        location: string;
        workflow: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowExecutionsStart(params: {
        project: string;
        location: string;
        workflow: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    workflowExecutionsGet(params: {
        project: string;
        location: string;
        workflow: string;
        execution: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowExecutionsListEvents(params: {
        project: string;
        location: string;
        workflow: string;
        execution: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowExecutionsStop(params: {
        project: string;
        location: string;
        workflow: string;
        execution: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    workflowTriggersList(params: {
        project: string;
        location: string;
        workflow: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowTriggersCreate(params: {
        project: string;
        location: string;
        workflow: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    workflowTriggersDelete(params: {
        project: string;
        location: string;
        workflow: string;
        trigger: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowTriggersGet(params: {
        project: string;
        location: string;
        workflow: string;
        trigger: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowTriggersUpdate(params: {
        project: string;
        location: string;
        workflow: string;
        trigger: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    workflowsListVersions(params: {
        project: string;
        location: string;
        workflow: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowsCreateVersion(params: {
        project: string;
        location: string;
        workflow: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    workflowsGetVersion(params: {
        project: string;
        location: string;
        workflow: string;
        version: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    workflowsValidate(params: {
        project: string;
        location: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    personS3KeysList(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    personS3KeysCreate(params: {
        project: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    personS3KeysDelete(params: {
        project: string;
        s3Key: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    personS3KeysRotate(params: {
        project: string;
        s3Key: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    personS3KeysCreateConsoleKey(params: {
        project: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    serviceAccountsList(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    serviceAccountsCreate(params: {
        project: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    serviceAccountDetailsGet(params: {
        project: string;
        serviceAccount: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    serviceAccountBoundTokenPolicyGet(params: {
        project: string;
        serviceAccount: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    serviceAccountBoundTokenPolicyUpdate(params: {
        project: string;
        serviceAccount: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    serviceAccountCertificatesList(params: {
        project: string;
        serviceAccount: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    serviceAccountCertificatesCreate(params: {
        project: string;
        serviceAccount: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    serviceAccountCertificatesDelete(params: {
        project: string;
        serviceAccount: string;
        thumbprint: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    serviceAccountHmacKeysList(params: {
        project: string;
        serviceAccount: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    serviceAccountHmacKeysCreate(params: {
        project: string;
        serviceAccount: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    serviceAccountHmacKeysDelete(params: {
        project: string;
        serviceAccount: string;
        hmacKey: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    serviceAccountHmacKeysRotate(params: {
        project: string;
        serviceAccount: string;
        hmacKey: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    serviceAccountKeysList(params: {
        project: string;
        serviceAccount: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    serviceAccountKeysCreate(params: {
        project: string;
        serviceAccount: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    serviceAccountKeysDelete(params: {
        project: string;
        serviceAccount: string;
        key: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectServicesDisable(params: {
        project: string;
        service: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectServicesEnable(params: {
        project: string;
        service: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    supportCasesList(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    supportCasesCreate(params: {
        project: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    supportCasesGet(params: {
        project: string;
        supportCase: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    supportCasesListAttachments(params: {
        project: string;
        supportCase: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    supportCasesCreateAttachment(params: {
        project: string;
        supportCase: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    supportCasesGetAttachment(params: {
        project: string;
        supportCase: string;
        attachment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    supportCasesViewAttachment(params: {
        project: string;
        supportCase: string;
        attachment: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    supportCasesListComments(params: {
        project: string;
        supportCase: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    supportCasesCreateComment(params: {
        project: string;
        supportCase: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    supportCasesListDrafts(params: {
        project: string;
        supportCase: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    supportCasesClose(params: {
        project: string;
        supportCase: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    supportCasesEscalate(params: {
        project: string;
        supportCase: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    supportCasesReopen(params: {
        project: string;
        supportCase: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    userPoolsList(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolsCreate(params: {
        project: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    userPoolsDelete(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolsGet(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolsUpdate(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    userPoolClientsList(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolClientsCreate(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    userPoolClientsDelete(params: {
        project: string;
        userPool: string;
        client: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolClientsGet(params: {
        project: string;
        userPool: string;
        client: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolClientsUpdate(params: {
        project: string;
        userPool: string;
        client: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    userPoolClientsRotateSecret(params: {
        project: string;
        userPool: string;
        client: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolUsersList(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolUsersCreate(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    userPoolUsersDelete(params: {
        project: string;
        userPool: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolUsersGet(params: {
        project: string;
        userPool: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolUsersUpdate(params: {
        project: string;
        userPool: string;
        user: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    userPoolSessionsList(params: {
        project: string;
        userPool: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolSessionsRevoke(params: {
        project: string;
        userPool: string;
        user: string;
        session: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolUsersDisable(params: {
        project: string;
        userPool: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolUsersEnable(params: {
        project: string;
        userPool: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolUsersResetFactors(params: {
        project: string;
        userPool: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolUsersSignOut(params: {
        project: string;
        userPool: string;
        user: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolUsersExportUsers(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolUsersImportUsers(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    userPoolsListEvents(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolsQuickStart(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolsRemoveIdentityProvider(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolsRotateKeys(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    userPoolsSetIdentityProvider(params: {
        project: string;
        userPool: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    projectIamGetIamPolicy(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectPreviewIssuePreviewLink(params: {
        project: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    inventoryListResources(params: {
        project: string;
        [key: string]: any;
    }, options?: RequestOptions): Promise<any>;
    projectIamSetIamPolicy(params: {
        project: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    projectAccessTestIamPermissions(params: {
        project: string;
        [key: string]: any;
    }, body?: any, options?: RequestOptions): Promise<any>;
    registrationPolicySingletonGet(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    registrationPolicySingletonUpdate(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    catalogueList(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    signinProvidersList(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    signupOffersGet(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    supportContactSubmit(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    waitlistOptOut(params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
}
