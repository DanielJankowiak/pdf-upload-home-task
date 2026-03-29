import { renderHook, act } from "@testing-library/react";
import { usePDFSigner } from "./usePDF";

describe("usePDFSigner Hook", () => {
	it("should initialize with the upload stage and null file", () => {
		const { result } = renderHook(() => usePDFSigner());

		expect(result.current.stage).toBe("upload");
		expect(result.current.file).toBeNull();
		expect(result.current.pdfBytes).toBeNull();
	});

	it("should handle file selection and read bytes", async () => {
		const { result } = renderHook(() => usePDFSigner());

		const file = new File(["dummy content"], "test.pdf", {
			type: "application/pdf",
		});

		act(() => {
			result.current.handleFile(file);
		});

		await new Promise((r) => setTimeout(r, 100));

		expect(result.current.file).toEqual(file);
		expect(result.current.pdfBytes).not.toBeNull();
	});

	it("should reset back to initial state", () => {
		const { result } = renderHook(() => usePDFSigner());

		act(() => {
			result.current.reset();
		});

		expect(result.current.stage).toBe("upload");
		expect(result.current.file).toBeNull();
	});
});
