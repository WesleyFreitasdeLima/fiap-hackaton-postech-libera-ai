import { isFinalizedRequest } from "@/data/creditRequests";
import type { CreditRequest } from "@/data/creditRequests";
import RequestSummary from "./RequestSummary";

const styles = {
  column: "space-y-6",
};

type Props = {
  request: CreditRequest;
  modalityLabel: string;
};

export default function CreditRequestDetails({ request, modalityLabel }: Props) {
  const finalized = isFinalizedRequest(request.status);

  return (
    <div className={styles.column}>
      <RequestSummary
        request={request}
        modalityLabel={modalityLabel}
        status={request.status}
        canCancel={!finalized}
      />
    </div>
  );
}
