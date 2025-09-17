//Por alguna razón, si no importo este CSS se jode el layout.
import "./_HomeView.css";
import FilesLoop from "@/app/_components/Elements/_FilesLoop";

export default function DefaultHomeView() {
  return (
    <div>
      <FilesLoop />
    </div>
  );
}
