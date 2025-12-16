import { auth } from "../_lib/auth";
import { getBookedDatesByCabinId, getSettings } from "../_lib/data-service";
import DateSelector from "./DateSelector";
import LoginMessage from "./LoginMessage";
import ReservationForm from "./ReservationForm";

async function Reservations({ cabin }) {
  const [settings, bookedDates] = await Promise.all([
    getSettings(),
    getBookedDatesByCabinId(cabin.id),
  ]);
  const session = await auth();
  return (
    <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-primary-800 min-h-[400px] h-full  ">
      <div className="col-span-2 h-full">
        <DateSelector
          settings={settings}
          bookedDates={bookedDates}
          cabin={cabin}
        />
      </div>

      {session?.user ? (
        <div className="col-span-1 ">
          <ReservationForm cabin={cabin} user={session.user} />
        </div>
      ) : (
        <LoginMessage />
      )}
    </div>
  );
}

export default Reservations;
