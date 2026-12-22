char	*ft_strcpy(char *dest, char *src)
{
	char *buffer;

	buffer = dest;
	while (*src != '\0')
	{
		*buffer = *src;
		src++;
		buffer++;
	}
	*buffer = '\0';
	return (dest);
}
