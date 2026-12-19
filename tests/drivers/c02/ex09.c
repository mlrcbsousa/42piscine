#include "../driver.h"

char	*ft_strcapitalize(char *str);

int	main(int argc, char **argv)
{
	INPUTS("salut, comment tu vas ? 42mots quarante-deux; cinquante+et+un", "Hello WORLD", "", "x");
	for (int i = 0; i < n_in; i++)
	{
		char	*s = strdup(in[i]);
		char	*r = ft_strcapitalize(s);

		show(s);
		printf("%s\n", r == s ? "" : " (does not return str)");
		free(s);
	}
	return (0);
}
