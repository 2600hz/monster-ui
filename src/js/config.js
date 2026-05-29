/**
 * This file lets you connect your different backend services to Monster UI and
 * exposes other settings like whitelabeling that can be set for the entire UI.
 *
 * This minimal, working example is designed to get you up and running in no
 * time when Monster UI is installed on the same server running Kazoo and the
 * APIs are accessible at the default location (`:8000/v2/`).
 *
 * If that is not the case, you will need to hook up your Kazoo server with the
 * `api.'default'` property and you should be good to go.
 *
 * For a full list and description of configurable options, head over to:
 * https://docs.2600hz.com/ui/docs/configuration/
 */
define({
	'api': {
		'default': 'https://portal.kazoo-dev-1.2600hz.ooma.com:8443/v2/',
		'socket': 'wss://portal.kazoo-dev-1.2600hz.ooma.com:5555'
	},
	'kazooClusterId': '471a51b6f3a835b84b80bb16c319e83a',
	'whitelabel': {
		'applicationTitle': 'Monster UI',
		'callReportEmail': 'support@2600hz.com',
		'companyName': '2600hz',
		'nav': {
			'help': 'http://wiki.2600hz.com'
		},
		'acceptCharges': {
			'autoAccept': false,
			'showInvoiceSummary': true
		},
		'allowAccessList': false,
		'appLinks': {},
		'bookkeepers': {
			'braintree': true,
			'payphone': true,
			'iou': true
		},
		'disableNumbersFeatures': false,
		'hideAppStore': false,
		'hideBuyNumbers': false,
		'hideNewAccountCreation': false,
		'includes': [],
		'language': 'en-US',
		'logoutTimer': 15,
		'preventDIDFormatting': false,
		'countryCode': 'US',
		'showMediaUploadDisclosure': false,
		'showPAssertedIdentity': false,
		'useDropdownApploader': false,
		'disableFirstUseWalkthrough': false,
		'invoiceRangeConfig': 6
	},
	'developerFlags': {
		'showAllCallflows': false,
		'showJsErrors': false,
		'build': {
			'type': 'production',
			'version': '5.4-19'
		}
	},
	'currencyCode': 'USD',
	'allowCrossSiteUsage': false,
	'port': {
		'loa': 'http://ui.zswitch.net/Editable.LOA.Form.pdf',
		'resporg': 'http://ui.zswitch.net/Editable.Resporg.Form.pdf'
	},
	'bypassAppStorePermissions': false
});
