char	*ft_strlowcase(char *str)
{
	char *buffer;

	buffer = str;
	while (*buffer != '\0')
	{
		if (*buffer >= 'A' && *buffer <= 'Z')
			*buffer += 32;
		buffer++;
	}
	return (str);
}
