import fetchFn from "@/utils/fetchFn";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const QUERY_KEY = [
  "jyotirling",
  "location",
  "season",
  "travel",
  "accommodation",
  "tirthAndFestival",
  "templeInfo",
];

const useGetJyotirlingas = () => {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => fetchFn("jyotirlingam"),
    select: (data) => data.jyotirlingas,
  });
};

const useGetLocations = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: ["location"],
    mutationFn: (id) =>
      fetchFn(`jyotirlingam/${id}/location`, { method: "PATCH" }),
    onSuccess: (res, id) => {
      qc.setQueryData(QUERY_KEY, (old) => {
        if (!old) return old;
        return {
          ...old,
          jyotirlingas: old.jyotirlingas.map((item) =>
            item._id === id ? { ...item, location: res.location } : item,
          ),
        };
      });
    },
  });
};
const useGetSeasonalInfo = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: ["season"],
    mutationFn: (id) =>
      fetchFn(`jyotirlingam/${id}/season`, { method: "PATCH" }),
    onSuccess: (res, id) => {
      qc.setQueryData(QUERY_KEY, (old) => {
        if (!old) return old;
        return {
          ...old,
          jyotirlingas: old.jyotirlingas.map((item) =>
            item._id === id ? { ...item, season: res.season } : item,
          ),
        };
      });
    },
  });
};
const useGetTravelPlan = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: ["travel"],
    mutationFn: (id) =>
      fetchFn(`jyotirlingam/${id}/nearest`, { method: "PATCH" }),
    onSuccess: (res, id) => {
      qc.setQueryData(QUERY_KEY, (old) => {
        if (!old) return old;
        return {
          ...old,
          jyotirlingas: old.jyotirlingas.map((item) =>
            item._id === id ? { ...item, travelPlan: res.travelPlan } : item,
          ),
        };
      });
    },
  });
};
const useGetAccomodation = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: ["accommodation"],
    mutationFn: (id) =>
      fetchFn(`jyotirlingam/${id}/accommodation`, { method: "PATCH" }),
    onSuccess: (res, id) => {
      qc.setQueryData(QUERY_KEY, (old) => {
        if (!old) return old;
        return {
          ...old,
          jyotirlingas: old.jyotirlingas.map((item) =>
            item._id === id
              ? { ...item, accommodation: res.accommodation }
              : item,
          ),
        };
      });
    },
  });
};
const useGetTirthAndFestival = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: ["tirthAndFestival"],
    mutationFn: (id) =>
      fetchFn(`jyotirlingam/${id}/tirthAndFestival`, { method: "PATCH" }),
    onSuccess: (res, id) => {
      qc.setQueryData(QUERY_KEY, (old) => {
        if (!old) return old;
        return {
          ...old,
          jyotirlingas: old.jyotirlingas.map((item) =>
            item._id === id
              ? { ...item, tirthAndFestival: res.tirthAndFestival }
              : item,
          ),
        };
      });
    },
  });
};

const useGetTempleInfo = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: ["templeInfo"],
    mutationFn: (id) =>
      fetchFn(`jyotirlingam/${id}/templeInfo`, { method: "PATCH" }),
    onSuccess: (res, id) => {
      if (!res?.templeInfo) return;
      qc.setQueryData(QUERY_KEY, (old) => {
        if (!old?.jyotirlingas) return old;
        return {
          ...old,
          jyotirlingas: old.jyotirlingas.map((item) =>
            item._id === id ? { ...item, ...res.templeInfo } : item,
          ),
        };
      });
    },
  });
};

export {
  useGetJyotirlingas,
  useGetLocations,
  useGetSeasonalInfo,
  useGetTravelPlan,
  useGetAccomodation,
  useGetTirthAndFestival,
  useGetTempleInfo,
};
