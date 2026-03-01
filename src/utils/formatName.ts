export const formatName = (name: string | undefined | null) => {
  if (!name) return "No Name";
  
  const words = name.trim().split(/\s+/).filter(Boolean);
  const capitalizedWords = words.map(word => 
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  );

  return capitalizedWords.join(" ");
};
