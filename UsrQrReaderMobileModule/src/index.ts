import {
	BaseRequest,
	CrtRequest,
	BaseRequestHandler,
	CrtRequestHandler,
	CrtModule,
	bootstrapCrtModule,
	DoBootstrap,
	BarcodeScanService,
	BarcodeScanResult
} from "@creatio/mobile-common";

const MODULE_NAME = "UsrQrReaderMobileModule";
const PROCESS_URL = "https://peaceful-evolution-demo.creatio.com/0/ServiceModel/ProcessEngineService.svc/UsrQRReader/Execute";

@CrtRequest({
	type: "usr.RunQrReaderProcessRequest"
})
export class RunQrReaderProcessRequest extends BaseRequest {}

@CrtRequestHandler({
	requestType: "usr.RunQrReaderProcessRequest",
	type: "usr.RunQrReaderProcessHandler",
	scopes: ["MobileFUIContactRecordPageSettingsDefaultWorkplace"]
})
export class RunQrReaderProcessHandler extends BaseRequestHandler<RunQrReaderProcessRequest> {
	public async handle(request: RunQrReaderProcessRequest): Promise<unknown> {
		const scanResult: BarcodeScanResult = await new BarcodeScanService().scan();

		if (!scanResult?.rawContent) {
			request.$context["QrScanStatus"] = "QR scan was canceled or empty.";
			return this.next?.handle(request);
		}

		const qrValue = scanResult.rawContent;
		const scannedAt = new Date().toISOString();

		request.$context["QrValue"] = qrValue;
		request.$context["ScannedAt"] = scannedAt;
		request.$context["QrScanStatus"] = `Scanned: ${qrValue}`;

		const processUrl =
			`${PROCESS_URL}?QrValue=${encodeURIComponent(qrValue)}` +
			`&ScannedAt=${encodeURIComponent(scannedAt)}` +
			`&SourceApp=${encodeURIComponent("MobileApp")}`;

		const response = await fetch(processUrl, {
			method: "GET",
			credentials: "include"
		});

		if (!response.ok) {
			throw new Error(`UsrQRReader failed. HTTP ${response.status}`);
		}

		request.$context["QrScanStatus"] = "UsrQRReader started successfully.";
		return this.next?.handle(request);
	}
}

@CrtModule({
	requestHandlers: [RunQrReaderProcessHandler]
})
export class UsrQrReaderMobileModule implements DoBootstrap {
	bootstrap(): void {
		bootstrapCrtModule(MODULE_NAME, UsrQrReaderMobileModule);
	}
}
