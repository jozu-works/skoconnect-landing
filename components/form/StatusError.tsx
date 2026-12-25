import { FORM_ERROR_STYLE, type RequestStatus } from "@/components/requestModalStyles";

interface StatusErrorProps {
  readonly status: RequestStatus;
  readonly errorMsg: string;
}

/** Shared error banner rendered while a request form is in the error state */
export default function StatusError({ status, errorMsg }: StatusErrorProps) {
  return (
    <>
      {status === 'error' && (
        <p style={FORM_ERROR_STYLE}>{errorMsg}</p>
      )}
    </>
  );
}
