char	*ft_strupcase(char *str)
{
	char *buffer;

	buffer = str;
	while (*buffer != '\0')
	{
		if (*buffer >= 'a' && *buffer <= 'z')
			*buffer -= 32;
		buffer++;
	}
	return (str);
}
