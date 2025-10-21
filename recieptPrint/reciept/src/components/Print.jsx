import React from "react";
import { Check, Clock, Stamp } from "lucide-react";

const Print = () => {
  const people = [
    {
      name: "John Doe",
      isPaid: true,
      emoji: "👨🏽‍🍳",
      color: "#1d3557",
    },
    {
      name: "Anate",
      isPaid: false,
      emoji: "🤵🏽‍♂️",
      color: "#ffa5ab",
    },
    {
      name: "DrUiDdE",
      isPaid: true,
      emoji: "👨🏽‍🍳",
      color: "#ccd5ae",
    },

    {
      name: "Kashif",
      isPaid: false,
      emoji: "👨🏽",
      color: "#ccd5ae",
    },

    {
      name: "Dara",
      isPaid: true,
      emoji: "👨🏽",
      color: "#6c757d",
    },
  ];
  const totalAmount = 30000;
  const expectedPaymentPerPerson = totalAmount / people.length;
  const paidCount = people.filter((p) => p.isPaid).length;

  return (
    <div className="min-h-[591px] ">
      <div className="printer w-full h-[100px] bg-gray-900 rounded-[20px] shadow-md px-5 pt-3 ">
        {/*
         */}

        <div className="bg-black w-full h-[20px] rounded-lg px-3 pt-[7px]">
          {/* Paper */}
          <div className="reciept bg-white w-full  rounded-md pt-[20px] pb-3 px-2 flex flex-col gap-6">
            <p className="border-t-2 border-b-2 border-black border-dashed p-2 text-center tracking-widest text-base">
              Trip Invoice - Japan Summer 2025
            </p>

            <div className="flex w-full  flex-col gap-1 px-2 pb-2 border-b-gray-100 border-b-[2px] text-sm ">
              <div className="flex justify-between">
                <p className="text-gray-400">Total</p>
                <p>${totalAmount}</p>
              </div>
              <div className="flex justify-between ">
                <p className="text-gray-400">Per Person</p>
                <p>${expectedPaymentPerPerson}</p>
              </div>
            </div>

            <div className="flex flex-col w-full px-2">
              {people.map((person) => (
                <div className="flex items-center  border-b-gray-100 border-b-[1px]">
                  <div className="flex items-center justify-center p-2 border-r-gray-100 border-r-[1px]">
                    <div
                      className="h-4 w-4 flex items-center justify-center p-[10px] rounded-full"
                      style={{ backgroundColor: person.color }}
                    >
                      {person.emoji}
                    </div>
                  </div>
                  <div className="p-2 text-[12px] flex items-center justify-between w-full">
                    <p>{person.name}</p>
                    <div className=" flex items-center justify-center gap-1 p-[2px] rounded-lg border ">
                      <p>
                        {person.isPaid ? (
                          <Check
                            color="white"
                            size={"12px"}
                            strokeWidth={3}
                            className="bg-green-600 rounded-full p-[2px]"
                          />
                        ) : (
                          <Clock
                            color="white"
                            size={"12px"}
                            className="bg-yellow-600 rounded-full "
                          />
                        )}
                      </p>
                      <p className="font-bold text-gray-400">
                        {person.isPaid ? "Paid" : "Unpaid"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex p-3 rounded-lg flex-col border-gray-100 border-[1px] text-sm gap-2">
              <div className="flex w-full items-center justify-between">
                <p className="text-[12px]">Payment Status</p>
                <p className="font-bold text-gray-900">
                  {paidCount === people.length ? "PAID" : "UNPAID"}
                </p>
              </div>

              {/* Progress bar */}
              <div className="relative flex items-center justify-between mt-3">
                <div className="absolute top-1/2 left-0 w-full h-[8px] bg-gray-300 transform -translate-y-1/2"></div>

                <div
                  className="absolute top-1/2 left-0 h-[8px] bg-gray-700 transform -translate-y-1/2 transition-all duration-500 z-0"
                  style={{
                    width:
                      paidCount > 0
                        ? `${(paidCount / (people.length - 1)) * 100}%`
                        : "0%",
                  }}
                ></div>

                {/* Bars */}
                {people.map((person, index) => {
                  const isPaid = index < paidCount;
                  const isNext =
                    index === paidCount && paidCount !== people.length;
                  const isLast = index === people.length - 1;

                  return (
                    <div
                      key={index}
                      className="bar relative z-10 w-7 h-7 rounded-full p-1 flex items-center justify-center transition-all duration-300 bg-white"
                    >
                      {isPaid && (
                        <div className="w-5 h-5 rounded-full bg-green-600 flex items-center justify-center ">
                          <Check size={12} color="white" strokeWidth={5} />
                        </div>
                      )}
                      {isNext && (
                        <div className="w-5 h-5 rounded-full bg-gray-700"></div>
                      )}
                      {isLast && (
                        <Stamp size={15} color={isPaid ? "white" : "black"} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between p-2 px-3">
                <button className="button px-[20px] py-[5px] text-sm  bg-gray-700 text-white rounded-full">Send Reminder</button>
                <button className="button px-[20px] py-[5px] text-sm  rounded-full">Download Invoice</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Print;
