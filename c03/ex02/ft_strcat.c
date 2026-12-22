char	*ft_strcat(char *dest, char *src)
{
	char	*buffer;

	buffer = dest;
	while (*buffer != '\0')
		buffer++;
	while (*src != '\0')
	{
		*buffer = *src;
		buffer++;
		src++;
	}
	*buffer = '\0';
	return (dest);
}
